export const PATHS = {
  foundation: {
    label: 'Fondasi',
    min: 0,
    max: 40,
    color: 'bg-sky-100 text-sky-800',
    description: 'Belajar bertahap dengan contoh konkret, petunjuk lebih sering, dan angka yang sederhana.',
  },
  developing: {
    label: 'Berkembang',
    min: 41,
    max: 75,
    color: 'bg-amber-100 text-amber-800',
    description: 'Menguatkan hubungan antar-konsep melalui simulasi dan soal penerapan menengah.',
  },
  advanced: {
    label: 'Mahir',
    min: 76,
    max: 100,
    color: 'bg-emerald-100 text-emerald-800',
    description: 'Menyelesaikan tantangan analitis, optimasi sistem, dan pengambilan keputusan kompleks.',
  },
}

export const CONCEPT_LABELS = {
  kinetic: 'Energi kinetik',
  potential: 'Energi potensial gravitasi',
  transformation: 'Transformasi energi',
  power: 'Daya',
  efficiency: 'Efisiensi energi',
  renewable: 'Energi terbarukan',
}

export const MISCONCEPTION_INFO = {
  speedDouble: {
    title: 'Kecepatan dan energi kinetik',
    explanation: 'Energi kinetik berbanding dengan kuadrat kecepatan. Jika kecepatan menjadi dua kali, energi kinetik menjadi empat kali, bukan dua kali.',
  },
  potentialMassOnly: {
    title: 'Faktor energi potensial',
    explanation: 'Energi potensial gravitasi dipengaruhi massa, percepatan gravitasi, dan ketinggian: Ep = m × g × h.',
  },
  energyDisappears: {
    title: 'Energi tidak hilang',
    explanation: 'Energi tidak lenyap. Energi berubah bentuk, misalnya menjadi panas, bunyi, gerak, atau energi listrik.',
  },
  perfectEfficiency: {
    title: 'Efisiensi mesin nyata',
    explanation: 'Mesin nyata selalu mengalami rugi energi, misalnya karena gesekan dan panas. Karena itu, efisiensi 100% hampir tidak mungkin dicapai.',
  },
  renewableNoImpact: {
    title: 'Dampak energi terbarukan',
    explanation: 'Energi terbarukan lebih rendah emisi, tetapi tetap dapat menimbulkan dampak lingkungan dan sosial yang perlu dikelola.',
  },
  powerEqualsEnergy: {
    title: 'Daya berbeda dari energi',
    explanation: 'Energi adalah kemampuan melakukan usaha. Daya adalah laju penggunaan atau perubahan energi per satuan waktu.',
  },
}


export const preTestQuestions = [
  {
    id: 'pre-1', concept: 'kinetic',
    text: 'Kereta A dan B bermassa sama. Kecepatan B dua kali kecepatan A. Energi kinetik B adalah ...',
    options: ['Dua kali energi A', 'Empat kali energi A', 'Sama dengan energi A', 'Setengah energi A'],
    correct: 1,
    feedback: 'Ek = ½mv². Kecepatan dua kali membuat energi kinetik menjadi 2² = 4 kali.',
    misconceptionMap: { 0: 'speedDouble' },
  },
  {
    id: 'pre-2', concept: 'potential',
    text: 'Energi potensial gravitasi sebuah benda dipengaruhi oleh ...',
    options: ['Massa saja', 'Ketinggian saja', 'Massa, gravitasi, dan ketinggian', 'Kecepatan dan waktu'],
    correct: 2,
    feedback: 'Energi potensial gravitasi dirumuskan Ep = mgh.',
    misconceptionMap: { 0: 'potentialMassOnly' },
  },
  {
    id: 'pre-3', concept: 'transformation',
    text: 'Saat kereta mengerem, sebagian energi geraknya terutama berubah menjadi ...',
    options: ['Energi hilang sepenuhnya', 'Energi panas dan bunyi', 'Massa baru', 'Gaya gravitasi'],
    correct: 1,
    feedback: 'Energi berubah bentuk. Gesekan rem mengubah sebagian energi kinetik menjadi panas dan bunyi.',
    misconceptionMap: { 0: 'energyDisappears' },
  },
  {
    id: 'pre-4', concept: 'power',
    text: 'Dua mesin melakukan usaha yang sama. Mesin X menyelesaikannya lebih cepat. Pernyataan yang benar adalah ...',
    options: ['Energi X pasti lebih besar', 'Daya X lebih besar', 'Daya keduanya selalu sama', 'Energi dan daya adalah hal yang sama'],
    correct: 1,
    feedback: 'Daya adalah usaha atau energi per waktu. Untuk usaha sama, waktu lebih singkat berarti daya lebih besar.',
    misconceptionMap: { 3: 'powerEqualsEnergy' },
  },
  {
    id: 'pre-5', concept: 'efficiency',
    text: 'Sebuah turbin menerima energi 1.000 J dan menghasilkan energi listrik 850 J. Efisiensinya adalah ...',
    options: ['15%', '85%', '100%', '1.850%'],
    correct: 1,
    feedback: 'Efisiensi = energi keluaran ÷ energi masukan × 100% = 850 ÷ 1.000 × 100% = 85%.',
    misconceptionMap: { 2: 'perfectEfficiency' },
  },
  {
    id: 'pre-6', concept: 'renewable',
    text: 'Pernyataan paling tepat tentang pembangkit energi terbarukan adalah ...',
    options: ['Tidak memiliki dampak lingkungan sama sekali', 'Dapat digunakan tanpa pengelolaan', 'Emisinya cenderung lebih rendah, tetapi dampaknya tetap perlu dikelola', 'Selalu menghasilkan energi tanpa batas'],
    correct: 2,
    feedback: 'Energi terbarukan perlu dikelola agar manfaat energi tetap seimbang dengan perlindungan lingkungan.',
    misconceptionMap: { 0: 'renewableNoImpact' },
  },
]

export const postTestQuestions = [
  {
    id: 'post-1', concept: 'kinetic',
    text: 'Sebuah kereta bermassa tetap menaikkan kecepatan dari 100 km/jam menjadi 200 km/jam. Energi kinetiknya menjadi ...',
    options: ['Dua kali', 'Tiga kali', 'Empat kali', 'Tetap'], correct: 2,
    feedback: 'Karena Ek ∝ v², kenaikan kecepatan dua kali membuat Ek menjadi empat kali.',
    misconceptionMap: { 0: 'speedDouble' },
  },
  {
    id: 'post-2', concept: 'potential',
    text: 'Air bermassa sama dinaikkan dari ketinggian 20 m ke 40 m. Energi potensialnya menjadi ...',
    options: ['Setengah', 'Dua kali', 'Empat kali', 'Tetap'], correct: 1,
    feedback: 'Ep ∝ h. Ketinggian dua kali membuat energi potensial dua kali.',
    misconceptionMap: { 3: 'potentialMassOnly' },
  },
  {
    id: 'post-3', concept: 'transformation',
    text: 'Urutan transformasi energi yang paling tepat pada PLTA adalah ...',
    options: ['Kimia → panas → listrik', 'Potensial air → kinetik → mekanik turbin → listrik', 'Listrik → potensial → kimia', 'Panas → nuklir → listrik'], correct: 1,
    feedback: 'Air di ketinggian memiliki energi potensial, bergerak menjadi kinetik, memutar turbin, lalu generator menghasilkan listrik.',
  },
  {
    id: 'post-4', concept: 'power',
    text: 'Pembangkit menghasilkan energi 600 MJ selama 10 s. Daya rata-ratanya adalah ...',
    options: ['6 MW', '60 MW', '600 MW', '6.000 MW'], correct: 1,
    feedback: 'P = E/t = 600 MJ ÷ 10 s = 60 MJ/s = 60 MW.',
    misconceptionMap: { 2: 'powerEqualsEnergy' },
  },
  {
    id: 'post-5', concept: 'efficiency',
    text: 'Sistem menerima daya air 120 MW dan menghasilkan listrik 96 MW. Efisiensinya adalah ...',
    options: ['20%', '80%', '96%', '125%'], correct: 1,
    feedback: 'η = Pkeluaran/Pmasukan × 100% = 96/120 × 100% = 80%.',
    misconceptionMap: { 2: 'perfectEfficiency' },
  },
  {
    id: 'post-6', concept: 'renewable',
    text: 'Keputusan terbaik untuk menjaga keberlanjutan PLTP adalah ...',
    options: ['Mengekstraksi uap semaksimal mungkin tanpa pemantauan', 'Mengembalikan fluida ke reservoir dan memantau tekanan', 'Mengabaikan emisi gas non-kondensabel', 'Membuka kawasan baru tanpa kajian'], correct: 1,
    feedback: 'Reinjeksi dan pemantauan reservoir membantu menjaga keberlanjutan sumber panas bumi.',
    misconceptionMap: { 0: 'renewableNoImpact' },
  },
]

export const whooshQuestions = [
  {
    id: 'whoosh-f-1', difficulty: 1, concept: 'kinetic',
    text: 'Jika massa tetap dan kecepatan kereta bertambah, energi kinetiknya ...',
    options: ['Berkurang', 'Bertambah', 'Tetap'], correct: 1,
    feedback: 'Energi kinetik meningkat saat kecepatan meningkat.',
  },
  {
    id: 'whoosh-f-2', difficulty: 1, concept: 'transformation',
    text: 'Saat rem bekerja, energi kinetik terutama berubah menjadi ...',
    options: ['Panas dan bunyi', 'Energi hilang', 'Massa'], correct: 0,
    feedback: 'Gesekan mengubah energi gerak menjadi panas dan bunyi.',
    misconceptionMap: { 1: 'energyDisappears' },
  },
  {
    id: 'whoosh-d-1', difficulty: 2, concept: 'kinetic',
    text: 'Kecepatan naik dari 100 menjadi 150 km/jam. Dengan massa tetap, rasio energi kinetik akhir terhadap awal adalah ...',
    options: ['1,5 kali', '2,25 kali', '3 kali'], correct: 1,
    feedback: '(150/100)² = 2,25.',
    misconceptionMap: { 0: 'speedDouble' },
  },
  {
    id: 'whoosh-d-2', difficulty: 2, concept: 'transformation',
    text: 'Strategi pengereman yang paling efisien untuk mengurangi pemborosan energi adalah ...',
    options: ['Pengereman mendadak setiap saat', 'Pengereman regeneratif dan deselerasi terencana', 'Membiarkan kereta melaju tanpa batas'], correct: 1,
    feedback: 'Pengereman regeneratif dapat mengubah sebagian energi gerak kembali menjadi energi listrik.',
  },
  {
    id: 'whoosh-a-1', difficulty: 3, concept: 'kinetic',
    text: 'Kereta 300 ton melaju 72 km/jam. Energi kinetiknya mendekati ...',
    options: ['6 MJ', '60 MJ', '600 MJ'], correct: 1,
    feedback: '72 km/jam = 20 m/s. Ek = ½ × 300.000 × 20² = 60.000.000 J = 60 MJ.',
  },
  {
    id: 'whoosh-a-2', difficulty: 3, concept: 'transformation',
    text: 'Jika sistem regeneratif mengembalikan 30% dari 80 MJ energi pengereman, energi yang kembali adalah ...',
    options: ['18 MJ', '24 MJ', '50 MJ'], correct: 1,
    feedback: '30% × 80 MJ = 24 MJ.',
  },
]

export const cirataQuestions = [
  {
    id: 'cirata-f-1', difficulty: 1, concept: 'potential',
    text: 'Menaikkan ketinggian air dengan massa tetap akan membuat energi potensial ...',
    options: ['Meningkat', 'Menurun', 'Tetap'], correct: 0,
    feedback: 'Ep = mgh, sehingga makin tinggi air, makin besar energi potensialnya.',
  },
  {
    id: 'cirata-f-2', difficulty: 1, concept: 'efficiency',
    text: 'Turbin nyata biasanya memiliki efisiensi kurang dari 100% karena ...',
    options: ['Ada rugi gesekan dan panas', 'Energi dapat diciptakan', 'Daya sama dengan energi'], correct: 0,
    feedback: 'Sebagian energi berubah menjadi panas, bunyi, dan turbulensi.',
    misconceptionMap: { 1: 'perfectEfficiency', 2: 'powerEqualsEnergy' },
  },
  {
    id: 'cirata-d-1', difficulty: 2, concept: 'power',
    text: 'Jika debit air naik sementara tinggi dan efisiensi tetap, daya keluaran akan ...',
    options: ['Naik', 'Turun', 'Tetap'], correct: 0,
    feedback: 'P = ρgQhη. Daya berbanding lurus dengan debit Q.',
  },
  {
    id: 'cirata-d-2', difficulty: 2, concept: 'transformation',
    text: 'Urutan energi pada PLTA yang benar adalah ...',
    options: ['Potensial → kinetik → mekanik → listrik', 'Listrik → panas → potensial', 'Kimia → nuklir → listrik'], correct: 0,
    feedback: 'Air jatuh menggerakkan turbin, lalu generator mengubah gerak menjadi listrik.',
  },
  {
    id: 'cirata-a-1', difficulty: 3, concept: 'power',
    text: 'Dengan ρ=1000 kg/m³, g≈10, Q=100 m³/s, h=80 m, η=90%, daya keluaran adalah ...',
    options: ['7,2 MW', '72 MW', '720 MW'], correct: 1,
    feedback: 'P = 1000 × 10 × 100 × 80 × 0,9 = 72.000.000 W = 72 MW.',
  },
  {
    id: 'cirata-a-2', difficulty: 3, concept: 'efficiency',
    text: 'Input 90 MW menghasilkan output 76,5 MW. Efisiensinya adalah ...',
    options: ['15%', '85%', '118%'], correct: 1,
    feedback: '76,5/90 × 100% = 85%.',
  },
]

export const kamojangScenarios = [
  {
    id: 'kamojang-1', difficulty: 1, concept: 'renewable',
    title: 'Tekanan reservoir menurun',
    text: 'Tim harus memilih tindakan operasi berikut.',
    options: [
      { text: 'Meningkatkan ekstraksi tanpa batas', correct: false, misconception: 'renewableNoImpact' },
      { text: 'Mengurangi ekstraksi sementara, memperkuat reinjeksi, dan memantau tekanan', correct: true },
      { text: 'Mengabaikan data tekanan', correct: false },
    ],
    feedback: 'Pengaturan ekstraksi dan reinjeksi membantu menjaga keseimbangan reservoir.',
  },
  {
    id: 'kamojang-2', difficulty: 1, concept: 'transformation',
    title: 'Alur energi panas bumi',
    text: 'Pilih urutan transformasi energi yang benar.',
    options: [
      { text: 'Panas bumi → energi uap → putaran turbin → listrik', correct: true },
      { text: 'Listrik → panas bumi → massa', correct: false },
      { text: 'Panas bumi → energi hilang seluruhnya', correct: false, misconception: 'energyDisappears' },
    ],
    feedback: 'Panas menghasilkan uap yang memutar turbin dan generator.',
  },
  {
    id: 'kamojang-3', difficulty: 2, concept: 'efficiency',
    title: 'Efisiensi turun',
    text: 'Output listrik menurun sementara input panas relatif sama. Langkah terbaik adalah ...',
    options: [
      { text: 'Menganggap efisiensi pasti tetap 100%', correct: false, misconception: 'perfectEfficiency' },
      { text: 'Memeriksa kebocoran, kerak, kondensor, dan performa turbin', correct: true },
      { text: 'Menambah input tanpa diagnosis', correct: false },
    ],
    feedback: 'Efisiensi membaik melalui diagnosis sumber rugi energi, bukan sekadar menambah input.',
  },
  {
    id: 'kamojang-4', difficulty: 3, concept: 'renewable',
    title: 'Ekspansi kapasitas',
    text: 'Permintaan listrik meningkat. Keputusan paling berkelanjutan adalah ...',
    options: [
      { text: 'Membuka sumur baru tanpa kajian', correct: false, misconception: 'renewableNoImpact' },
      { text: 'Melakukan kajian reservoir dan lingkungan, lalu ekspansi bertahap', correct: true },
      { text: 'Maksimalkan produksi meski tekanan turun cepat', correct: false },
    ],
    feedback: 'Ekspansi bertahap berbasis data menjaga pasokan sekaligus mengurangi risiko lingkungan dan reservoir.',
  },
]

export const missionMeta = {
  whoosh: {
    title: 'Kereta Cepat Whoosh', location: 'Jakarta–Bandung', icon: 'TrainFront',
    color: 'from-sky-500 to-cyan-500', concepts: ['kinetic', 'transformation'],
    description: 'Selidiki energi gerak kereta dan strategi pengereman yang aman serta efisien.',
  },
  cirata: {
    title: 'PLTA Cirata', location: 'Jawa Barat', icon: 'Waves',
    color: 'from-blue-500 to-indigo-500', concepts: ['potential', 'power', 'efficiency', 'transformation'],
    description: 'Atur ketinggian, debit, dan efisiensi turbin untuk mencapai target daya.',
  },
  kamojang: {
    title: 'PLTP Kamojang', location: 'Garut, Jawa Barat', icon: 'Flame',
    color: 'from-emerald-500 to-teal-500', concepts: ['renewable', 'efficiency', 'transformation'],
    description: 'Kelola sumber panas bumi melalui keputusan operasi yang efektif dan berkelanjutan.',
  },
}

export const dummyStudents = [
  {
    id: 'dummy-001', name: 'Alya Putri', className: 'XI IPA 1', preScore: 50, postScore: 83, path: 'developing',
    points: 920, attempts: 11, helpUses: 2, durationSeconds: 2940,
    missionProgress: { whoosh: 100, cirata: 100, kamojang: 100 },
    conceptStats: {
      kinetic: { correct: 4, wrong: 1 }, potential: { correct: 3, wrong: 1 }, transformation: { correct: 5, wrong: 1 },
      power: { correct: 2, wrong: 2 }, efficiency: { correct: 3, wrong: 1 }, renewable: { correct: 3, wrong: 0 },
    }, misconceptions: ['powerEqualsEnergy'], completed: true,
  },
  {
    id: 'dummy-002', name: 'Raka Pratama', className: 'X IPA 2', preScore: 33, postScore: 67, path: 'foundation',
    points: 710, attempts: 15, helpUses: 6, durationSeconds: 3780,
    missionProgress: { whoosh: 100, cirata: 75, kamojang: 50 },
    conceptStats: {
      kinetic: { correct: 3, wrong: 3 }, potential: { correct: 2, wrong: 3 }, transformation: { correct: 3, wrong: 2 },
      power: { correct: 1, wrong: 3 }, efficiency: { correct: 2, wrong: 2 }, renewable: { correct: 2, wrong: 1 },
    }, misconceptions: ['speedDouble', 'potentialMassOnly'], completed: false,
  },
  {
    id: 'dummy-003', name: 'Nadia Salsabila', className: 'XI IPA 3', preScore: 83, postScore: 100, path: 'advanced',
    points: 1260, attempts: 8, helpUses: 0, durationSeconds: 2160,
    missionProgress: { whoosh: 100, cirata: 100, kamojang: 100 },
    conceptStats: {
      kinetic: { correct: 5, wrong: 0 }, potential: { correct: 4, wrong: 0 }, transformation: { correct: 5, wrong: 0 },
      power: { correct: 4, wrong: 1 }, efficiency: { correct: 4, wrong: 0 }, renewable: { correct: 4, wrong: 0 },
    }, misconceptions: [], completed: true,
  },
]
