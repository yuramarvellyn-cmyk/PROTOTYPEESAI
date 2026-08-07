import { createContext, useContext, useMemo, useState } from 'react'
import { CONCEPT_LABELS, PATHS, preTestQuestions, postTestQuestions } from '../data/content'

const STORAGE_KEY = 'fisikara-v1'

const emptyConceptStats = () => Object.fromEntries(
  Object.keys(CONCEPT_LABELS).map((key) => [key, {
    correct: 0,
    wrong: 0,
    consecutiveCorrect: 0,
    consecutiveWrong: 0,
    difficulty: 1,
    helpUses: 0,
  }]),
)

const initialStore = { students: [], activeStudentId: null }

function loadStore() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!parsed || !Array.isArray(parsed.students)) return initialStore
    return parsed
  } catch {
    return initialStore
  }
}

function pathFromScore(score) {
  if (score <= 40) return 'foundation'
  if (score <= 75) return 'developing'
  return 'advanced'
}

function scoreAnswers(questions, answers) {
  const correct = questions.reduce((total, question, index) => (
    total + (answers[index] === question.correct ? 1 : 0)
  ), 0)
  return Math.round((correct / questions.length) * 100)
}

function misconceptionsFromAnswers(questions, answers) {
  return questions.flatMap((question, index) => {
    const selected = answers[index]
    const flag = question.misconceptionMap?.[selected]
    return flag ? [flag] : []
  })
}

const GameContext = createContext(null)

export function GameProvider({ children }) {
  const [store, setStore] = useState(loadStore)

  const persist = (producer) => {
    setStore((current) => {
      const next = producer(current)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const activeStudent = useMemo(
    () => store.students.find((student) => student.id === store.activeStudentId) || null,
    [store],
  )

  const startStudent = ({ name, className }) => {
    const id = `student-${Date.now()}`
    const student = {
      id,
      name: name.trim(),
      className: className.trim(),
      createdAt: new Date().toISOString(),
      startedAt: Date.now(),
      preScore: null,
      postScore: null,
      path: null,
      points: 0,
      lives: 3,
      attempts: 0,
      helpUses: 0,
      durationSeconds: 0,
      answers: { pre: [], post: [], missions: [] },
      conceptStats: emptyConceptStats(),
      misconceptions: [],
      missionProgress: { whoosh: 0, cirata: 0, kamojang: 0 },
      badges: [],
      completed: false,
    }
    persist((current) => ({ students: [...current.students, student], activeStudentId: id }))
    return id
  }

  const submitPreTest = (answers) => {
    const score = scoreAnswers(preTestQuestions, answers)
    const path = pathFromScore(score)
    const initialDifficulty = path === 'foundation' ? 1 : path === 'developing' ? 2 : 3
    const flags = misconceptionsFromAnswers(preTestQuestions, answers)

    persist((current) => ({
      ...current,
      students: current.students.map((student) => {
        if (student.id !== current.activeStudentId) return student
        const conceptStats = emptyConceptStats()
        Object.keys(conceptStats).forEach((key) => { conceptStats[key].difficulty = initialDifficulty })
        preTestQuestions.forEach((question, index) => {
          const correct = answers[index] === question.correct
          conceptStats[question.concept][correct ? 'correct' : 'wrong'] += 1
        })
        return {
          ...student,
          preScore: score,
          path,
          answers: { ...student.answers, pre: answers },
          conceptStats,
          misconceptions: [...new Set(flags)],
          points: student.points + score * 2,
        }
      }),
    }))
    return { score, path }
  }

  const recordAnswer = ({ concept, correct, misconceptionId, questionId, mission, selected }) => {
    let outcome = { levelUp: false, reinforcement: false, difficulty: 1 }
    persist((current) => ({
      ...current,
      students: current.students.map((student) => {
        if (student.id !== current.activeStudentId) return student
        const previous = student.conceptStats[concept] || emptyConceptStats()[concept]
        const updated = { ...previous }
        updated[correct ? 'correct' : 'wrong'] += 1
        updated.consecutiveCorrect = correct ? previous.consecutiveCorrect + 1 : 0
        updated.consecutiveWrong = correct ? 0 : previous.consecutiveWrong + 1

        if (updated.consecutiveCorrect >= 2 && updated.difficulty < 3) {
          updated.difficulty += 1
          updated.consecutiveCorrect = 0
          outcome.levelUp = true
        }
        if (updated.consecutiveWrong >= 2) {
          updated.difficulty = Math.max(1, updated.difficulty - 1)
          updated.consecutiveWrong = 0
          outcome.reinforcement = true
        }
        outcome.difficulty = updated.difficulty

        return {
          ...student,
          attempts: student.attempts + 1,
          points: Math.max(0, student.points + (correct ? 100 * updated.difficulty : -15)),
          lives: correct ? Math.min(3, student.lives + (updated.consecutiveCorrect === 0 ? 1 : 0)) : Math.max(0, student.lives - 1),
          conceptStats: { ...student.conceptStats, [concept]: updated },
          misconceptions: misconceptionId
            ? [...new Set([...student.misconceptions, misconceptionId])]
            : student.misconceptions,
          answers: {
            ...student.answers,
            missions: [...student.answers.missions, {
              questionId, mission, concept, selected, correct, at: new Date().toISOString(),
            }],
          },
        }
      }),
    }))
    return outcome
  }

  const useHelp = (concept) => {
    persist((current) => ({
      ...current,
      students: current.students.map((student) => {
        if (student.id !== current.activeStudentId) return student
        return {
          ...student,
          helpUses: student.helpUses + 1,
          points: Math.max(0, student.points - 20),
          conceptStats: {
            ...student.conceptStats,
            [concept]: { ...student.conceptStats[concept], helpUses: student.conceptStats[concept].helpUses + 1 },
          },
        }
      }),
    }))
  }

  const updateMissionProgress = (mission, progress) => {
    persist((current) => ({
      ...current,
      students: current.students.map((student) => student.id !== current.activeStudentId ? student : ({
        ...student,
        missionProgress: { ...student.missionProgress, [mission]: Math.max(student.missionProgress[mission], progress) },
      })),
    }))
  }

  const completeMission = (mission, badge) => {
    persist((current) => ({
      ...current,
      students: current.students.map((student) => student.id !== current.activeStudentId ? student : ({
        ...student,
        points: student.points + 250,
        missionProgress: { ...student.missionProgress, [mission]: 100 },
        badges: [...new Set([...student.badges, badge])],
      })),
    }))
  }

  const submitPostTest = (answers) => {
    const score = scoreAnswers(postTestQuestions, answers)
    const flags = misconceptionsFromAnswers(postTestQuestions, answers)
    persist((current) => ({
      ...current,
      students: current.students.map((student) => {
        if (student.id !== current.activeStudentId) return student
        const conceptStats = { ...student.conceptStats }
        postTestQuestions.forEach((question, index) => {
          const correct = answers[index] === question.correct
          conceptStats[question.concept] = {
            ...conceptStats[question.concept],
            [correct ? 'correct' : 'wrong']: conceptStats[question.concept][correct ? 'correct' : 'wrong'] + 1,
          }
        })
        return {
          ...student,
          postScore: score,
          answers: { ...student.answers, post: answers },
          conceptStats,
          misconceptions: [...new Set([...student.misconceptions, ...flags])],
          points: student.points + score * 3,
          durationSeconds: Math.max(60, Math.round((Date.now() - student.startedAt) / 1000)),
          completed: true,
          badges: [...new Set([...student.badges, 'Penjelajah Energi Nusantara'])],
        }
      }),
    }))
    return score
  }

  const resetCurrentProgress = () => {
    persist((current) => ({
      students: current.students.filter((student) => student.id !== current.activeStudentId),
      activeStudentId: null,
    }))
  }

  const resetAllUserData = () => {
    localStorage.removeItem(STORAGE_KEY)
    setStore(initialStore)
  }

  const selectStudent = (id) => persist((current) => ({ ...current, activeStudentId: id }))

  const value = {
    store,
    activeStudent,
    paths: PATHS,
    startStudent,
    submitPreTest,
    recordAnswer,
    useHelp,
    updateMissionProgress,
    completeMission,
    submitPostTest,
    resetCurrentProgress,
    resetAllUserData,
    selectStudent,
  }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) throw new Error('useGame must be used inside GameProvider')
  return context
}
