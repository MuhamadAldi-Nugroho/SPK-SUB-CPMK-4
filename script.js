/* =========================================================================
   1. KONSTANTA & TABEL SAATY
   ========================================================================= */
const STORAGE_KEY = 'spk_ahp_studio_v1';
const RI_TABLE = [0, 0, 0.58, 0.90, 1.12, 1.24, 1.32, 1.41, 1.45, 1.49]; // n = 1..10

const SAATY_OPTIONS = [
  { val: 9, label: '9 — Mutlak lebih penting' },
  { val: 8, label: '8 — Mendekati mutlak lebih penting' },
  { val: 7, label: '7 — Sangat jelas lebih penting' },
  { val: 6, label: '6 — Di antara jelas & sangat jelas' },
  { val: 5, label: '5 — Jelas lebih penting' },
  { val: 4, label: '4 — Di antara sedikit & jelas' },
  { val: 3, label: '3 — Sedikit lebih penting' },
  { val: 2, label: '2 — Di antara sama & sedikit' },
  { val: 1, label: '1 — Sama penting' },
  { val: 1/2, label: '1/2 — Di antara sama & sedikit kurang' },
  { val: 1/3, label: '1/3 — Sedikit kurang penting' },
  { val: 1/4, label: '1/4 — Di antara sedikit & jelas kurang' },
  { val: 1/5, label: '1/5 — Jelas kurang penting' },
  { val: 1/6, label: '1/6 — Di antara jelas & sangat kurang' },
  { val: 1/7, label: '1/7 — Sangat jelas kurang penting' },
  { val: 1/8, label: '1/8 — Mendekati mutlak kurang' },
  { val: 1/9, label: '1/9 — Mutlak kurang penting' },
];

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard & Ringkasan', icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"/>` },
  { id: 'model', label: 'Data Kasus & Model', icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 5.625c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"/>` },
  { id: 'kriteria', label: 'Matriks Kriteria (AHP)', icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5"/>` },
  { id: 'alternatif', label: 'Matriks Alternatif (AHP)', icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0 1 12 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125"/>` },
  { id: 'hasil', label: 'Hasil Ranking & Sensitivitas', icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0"/>` },
  { id: 'validasi', label: 'Validasi, Uji Sistem & DB', icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"/>` },
];

const CHART_COLORS = ['#2563EB', '#059669', '#D97706', '#7C3AED', '#DC2626', '#0891B2', '#4F46E5', '#BE123C', '#65A30D', '#475569'];

/* =========================================================================
   2. MESIN MATEMATIKA AHP & UTILITAS
   ========================================================================= */
function getRI(n) {
  if (n <= 0) return 0;
  if (n > 10) return 1.49;
  return RI_TABLE[n - 1];
}

function computeAHP(matrix) {
  const n = matrix.length;
  if (n === 0) return { n: 0, colSums: [], normMatrix: [], weights: [], aw: [], lambdas: [], lambdaMax: 0, ci: 0, ri: 0, cr: 0, isConsistent: true };

  // 1. Jumlah Kolom S_j
  const colSums = Array(n).fill(0);
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      colSums[j] += Number(matrix[i][j]) || 0;
    }
  }

  // 2. Matriks Normalisasi a_bar_ij = a_ij / S_j
  const normMatrix = matrix.map((row) =>
    row.map((val, j) => (colSums[j] === 0 ? 0 : val / colSums[j]))
  );

  // 3. Vektor Prioritas (Bobot w_i) = rata-rata baris
  const weights = normMatrix.map((row) => row.reduce((a, b) => a + b, 0) / n);

  // 4. Weighted Sum Vector (Aw)_i = sum(a_ij * w_j)
  const aw = matrix.map((row) => row.reduce((sum, val, j) => sum + val * weights[j], 0));

  // 5. Lambda_i = (Aw)_i / w_i & lambda_max
  const lambdas = aw.map((val, i) => (weights[i] === 0 ? 0 : val / weights[i]));
  const lambdaMax = lambdas.reduce((a, b) => a + b, 0) / n;

  // 6. CI, RI, CR
  const ci = n <= 2 ? 0 : Math.max(0, (lambdaMax - n) / (n - 1));
  const ri = getRI(n);
  const cr = ri === 0 ? 0 : ci / ri;

  return {
    n,
    colSums,
    normMatrix,
    weights,
    aw,
    lambdas,
    lambdaMax,
    ci,
    ri,
    cr,
    isConsistent: cr <= 0.10 + 1e-9,
  };
}

function createIdentityMatrix(n) {
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => 1));
}

/**
 * Mengonversi nilai mentah alternatif menjadi matriks berpasangan konsisten (skala rasio Saaty).
 * Untuk Cost, nilai diinversi (semakin kecil semakin unggul).
 */
function generateConsistentMatrixFromRaw(values, type = 'Benefit') {
  const m = values.length;
  const mat = createIdentityMatrix(m);
  const scores = values.map((v) => {
    const num = Math.max(0.0001, Number(v) || 0.0001);
    return type === 'Cost' ? 1 / num : num;
  });
  const minS = Math.min(...scores);
  const maxS = Math.max(...scores);
  // Hitung rasio murni agar transitif sempurna -> CR ~ 0.0000
  for (let i = 0; i < m; i++) {
    for (let j = i + 1; j < m; j++) {
      let ratio = scores[i] / scores[j];
      // Batasi rentang agar tetap masuk akal dalam skala Saaty (1/9 .. 9)
      ratio = Math.min(9, Math.max(1 / 9, ratio));
      mat[i][j] = Number(ratio.toFixed(4));
      mat[j][i] = Number((1 / ratio).toFixed(4));
    }
  }
  return mat;
}

function formatRatioFraction(val) {
  if (Math.abs(val - 1) < 1e-4) return '1';
  if (val >= 1) {
    return Number.isInteger(val) ? String(val) : val.toFixed(2);
  }
  const inv = 1 / val;
  return `1/${Number.isInteger(Math.round(inv)) && Math.abs(inv - Math.round(inv)) < 0.05 ? Math.round(inv) : inv.toFixed(2)}`;
}

function closestSaatyValue(val) {
  let best = SAATY_OPTIONS[0].val;
  let minDiff = Infinity;
  for (const opt of SAATY_OPTIONS) {
    const d = Math.abs(opt.val - val);
    if (d < minDiff) {
      minDiff = d;
      best = opt.val;
    }
  }
  return best;
}

/* =========================================================================
   3. DATASET PRESET (3 KASUS MANAJERIAL)
   ========================================================================= */
function buildPreset(key) {
  if (key === 'karyawan') {
    const criteria = [
      { code: 'C1', name: 'Kinerja', type: 'Benefit', desc: 'Skor KPI tahunan karyawan (0–100)' },
      { code: 'C2', name: 'Kedisiplinan', type: 'Benefit', desc: 'Persentase kehadiran & ketepatan waktu (0–100)' },
      { code: 'C3', name: 'Kerja Sama', type: 'Benefit', desc: 'Penilaian kolaborasi tim (0–100)' },
      { code: 'C4', name: 'Inisiatif', type: 'Benefit', desc: 'Skor inovasi & proaktif (0–100)' },
      { code: 'C5', name: 'Masa Kerja', type: 'Benefit', desc: 'Lama bekerja dalam tahun' },
    ];
    const alternatives = [
      { code: 'A1', name: 'Budi Santoso', values: [92, 95, 88, 84, 6] },
      { code: 'A2', name: 'Rina Marlina', values: [89, 92, 94, 90, 4] },
      { code: 'A3', name: 'Fajar Nugroho', values: [95, 85, 82, 88, 5] },
      { code: 'A4', name: 'Dewi Lestari', values: [86, 90, 91, 82, 7] },
      { code: 'A5', name: 'Hendra Wijaya', values: [84, 88, 85, 79, 3] },
    ];
    const critMatrix = [
      [1,   2,   3,   4,   5],
      [1/2, 1,   2,   3,   4],
      [1/3, 1/2, 1,   2,   3],
      [1/4, 1/3, 1/2, 1,   2],
      [1/5, 1/4, 1/3, 1/2, 1],
    ];
    const altMatrices = criteria.map((c, idx) =>
      generateConsistentMatrixFromRaw(alternatives.map((a) => a.values[idx]), c.type)
    );
    return {
      presetKey: 'karyawan',
      title: 'Pemilihan Karyawan Terbaik',
      description: 'Evaluasi tahunan untuk menentukan karyawan terbaik perusahaan berdasarkan 5 kriteria objektif dan perilaku kerja.',
      criteria,
      alternatives,
      critMatrix,
      altMatrices,
    };
  }

  if (key === 'supplier') {
    const criteria = [
      { code: 'C1', name: 'Harga', type: 'Cost', desc: 'Harga satuan bahan baku (dalam ribu Rupiah)' },
      { code: 'C2', name: 'Kualitas', type: 'Benefit', desc: 'Skor standar mutu & lolos QC (0–100)' },
      { code: 'C3', name: 'Ketepatan Waktu', type: 'Benefit', desc: 'Persentase pengiriman tepat waktu (0–100)' },
      { code: 'C4', name: 'Garansi', type: 'Benefit', desc: 'Skor layanan retur & garansi (0–100)' },
      { code: 'C5', name: 'Fleksibilitas', type: 'Benefit', desc: 'Kemudahan perubahan order & termin bayar (0–100)' },
    ];
    const alternatives = [
      { code: 'A1', name: 'PT Sumber Jaya Makmur', values: [48, 92, 95, 88, 80] },
      { code: 'A2', name: 'CV Mitra Utama', values: [42, 85, 88, 80, 90] },
      { code: 'A3', name: 'PT Prima Nusantara', values: [55, 96, 94, 92, 85] },
      { code: 'A4', name: 'UD Berkah Sentosa', values: [39, 78, 82, 74, 88] },
      { code: 'A5', name: 'PT Global Material', values: [46, 89, 91, 86, 84] },
    ];
    const critMatrix = [
      [1,   1/2, 2,   3,   4],
      [2,   1,   2,   3,   5],
      [1/2, 1/2, 1,   2,   3],
      [1/3, 1/3, 1/2, 1,   2],
      [1/4, 1/5, 1/3, 1/2, 1],
    ];
    const altMatrices = criteria.map((c, idx) =>
      generateConsistentMatrixFromRaw(alternatives.map((a) => a.values[idx]), c.type)
    );
    return {
      presetKey: 'supplier',
      title: 'Pemilihan Supplier Bahan Baku',
      description: 'Seleksi pemasok utama bahan baku manufaktur dengan menyeimbangkan biaya (Cost), kualitas mutu, dan keandalan distribusi.',
      criteria,
      alternatives,
      critMatrix,
      altMatrices,
    };
  }

  // Default: Seleksi Penerima Beasiswa Prestasi
  const criteria = [
    { code: 'C1', name: 'IPK', type: 'Benefit', desc: 'Indeks Prestasi Kumulatif mahasiswa (0.00–4.00)' },
    { code: 'C2', name: 'Penghasilan Orang Tua', type: 'Cost', desc: 'Total penghasilan orang tua (juta Rp/bulan)' },
    { code: 'C3', name: 'Prestasi Akademik & Non-Akademik', type: 'Benefit', desc: 'Skor akumulasi kejuaraan & karya ilmiah (0–100)' },
    { code: 'C4', name: 'Jumlah Tanggungan Keluarga', type: 'Benefit', desc: 'Jumlah anggota keluarga yang ditanggung (orang)' },
    { code: 'C5', name: 'Keaktifan Organisasi', type: 'Benefit', desc: 'Skor keaktifan BEM/Himpunan/UKM (0–100)' },
  ];
  const alternatives = [
    { code: 'A1', name: 'Aditya Pratama', values: [3.86, 2.4, 88, 4, 85] },
    { code: 'A2', name: 'Nabila Rahmawati', values: [3.74, 1.8, 82, 5, 78] },
    { code: 'A3', name: 'Dimas Kurniawan', values: [3.58, 3.2, 92, 3, 90] },
    { code: 'A4', name: 'Siti Aisyah', values: [3.91, 4.5, 85, 2, 80] },
    { code: 'A5', name: 'Raka Saputra', values: [3.45, 1.5, 70, 4, 68] },
    { code: 'A6', name: 'Putri Maharani', values: [3.69, 2.1, 79, 3, 88] },
  ];
  const critMatrix = [
    [1,   2,   3,   4,   5],
    [1/2, 1,   2,   3,   4],
    [1/3, 1/2, 1,   2,   3],
    [1/4, 1/3, 1/2, 1,   2],
    [1/5, 1/4, 1/3, 1/2, 1],
  ];
  const altMatrices = criteria.map((c, idx) =>
    generateConsistentMatrixFromRaw(alternatives.map((a) => a.values[idx]), c.type)
  );
  return {
    presetKey: 'beasiswa',
    title: 'Seleksi Penerima Beasiswa Prestasi',
    description: 'Sistem Pendukung Keputusan seleksi penerima beasiswa prestasi mahasiswa berdasarkan capaian akademik, kondisi ekonomi, dan keaktifan organisasi.',
    criteria,
    alternatives,
    critMatrix,
    altMatrices,
  };
}

/* =========================================================================
   4. STATE APLIKASI & LOCALSTORAGE
   ========================================================================= */
let state = {
  activeTab: 'dashboard',
  activeAltCritIdx: 0,
  decimals: 4,
  sensWeights: null, // array override for What-If Simulator
  verbalPairI: 0,
  verbalPairJ: 1,
  blackBoxChecks: [
    { id: 'bb1', title: 'CRUD Kriteria & Alternatif', desc: 'Tambah, ubah, hapus kriteria (3–10) & alternatif (≥2) berhasil tanpa error.', status: 'Pass' },
    { id: 'bb2', title: 'Auto-Reciprocal Matriks', desc: 'Perubahan segitiga atas otomatis mengisi nilai resiprokal (1/a_ij) segitiga bawah.', status: 'Pass' },
    { id: 'bb3', title: 'Validasi Rasio Konsistensi (CR)', desc: 'Badge hijau muncul saat CR ≤ 0.10 dan peringatan merah saat CR > 0.10.', status: 'Pass' },
    { id: 'bb4', title: 'Sinkronisasi Data Mentah', desc: 'Konversi data mentah ke matriks berpasangan alternatif (Cost diinversi) berjalan 1 klik.', status: 'Pass' },
    { id: 'bb5', title: 'Simulasi Sensitivitas Real-Time', desc: 'Slider bobot auto-normalize 100% dan langsung memperbarui grafik serta indikator peringkat ↑↓.', status: 'Pass' },
    { id: 'bb6', title: 'Export CSV, JSON, SQL & LocalStorage', desc: 'Data tersimpan otomatis saat refresh dan file CSV/JSON/SQL berhasil diunduh.', status: 'Pass' },
  ],
  caseData: null,
};

let chartInstances = {};

function destroyCharts() {
  Object.values(chartInstances).forEach((ch) => {
    if (ch && typeof ch.destroy === 'function') ch.destroy();
  });
  chartInstances = {};
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      decimals: state.decimals,
      blackBoxChecks: state.blackBoxChecks,
      caseData: state.caseData,
    }));
  } catch (e) {
    console.warn('Gagal menyimpan ke localStorage:', e);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.caseData && parsed.caseData.criteria && parsed.caseData.alternatives) {
        state.caseData = parsed.caseData;
        state.decimals = parsed.decimals || 4;
        if (Array.isArray(parsed.blackBoxChecks)) state.blackBoxChecks = parsed.blackBoxChecks;
        return;
      }
    }
  } catch (e) {
    console.warn('Gagal memuat localStorage:', e);
  }
  state.caseData = buildPreset('beasiswa');
}

function fmt(num) {
  if (!isFinite(num)) return '0';
  return Number(num).toFixed(state.decimals);
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const colors = {
    success: 'bg-emerald-600 text-white',
    info: 'bg-blue-600 text-white',
    warning: 'bg-amber-600 text-white',
    error: 'bg-rose-600 text-white',
  };
  const el = document.createElement('div');
  el.className = `${colors[type] || colors.info} rounded-xl px-4 py-2.5 text-xs font-semibold shadow-lg transition-all duration-300 flex items-center gap-2`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => el.remove(), 300);
  }, 2800);
}

function openModal({ title, bodyHtml, actionsHtml }) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHtml;
  document.getElementById('modal-actions').innerHTML = actionsHtml;
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('hidden');
  overlay.classList.add('flex');
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('hidden');
  overlay.classList.remove('flex');
}

function toggleSidebar(open) {
  const sb = document.getElementById('sidebar');
  const bd = document.getElementById('mobile-backdrop');
  if (open) {
    sb.classList.remove('-translate-x-full');
    bd.classList.remove('hidden');
  } else {
    sb.classList.add('-translate-x-full');
    bd.classList.add('hidden');
  }
}

/* =========================================================================
   5. PERHITUNGAN GLOBAL SPK AHP
   ========================================================================= */
function computeFullModel(overrideWeights = null) {
  const { criteria, alternatives, critMatrix, altMatrices } = state.caseData;
  const critAHP = computeAHP(critMatrix);
  const usedWeights = overrideWeights && overrideWeights.length === criteria.length
    ? overrideWeights
    : critAHP.weights;

  const altAHPs = criteria.map((_, k) => {
    const mat = altMatrices[k] || createIdentityMatrix(alternatives.length);
    return computeAHP(mat);
  });

  const allConsistent = critAHP.isConsistent && altAHPs.every((a) => a.isConsistent);

  const rankingBase = alternatives.map((alt, i) => {
    const localWeights = altAHPs.map((res) => res.weights[i] || 0);
    const contribBase = localWeights.map((v, k) => v * critAHP.weights[k]);
    const scoreBase = contribBase.reduce((a, b) => a + b, 0);
    const contribUsed = localWeights.map((v, k) => v * usedWeights[k]);
    const scoreUsed = contribUsed.reduce((a, b) => a + b, 0);
    return {
      idx: i,
      code: alt.code,
      name: alt.name,
      values: alt.values,
      localWeights,
      contribBase,
      scoreBase,
      contribUsed,
      scoreUsed,
    };
  });

  const baseOrder = [...rankingBase].sort((a, b) => b.scoreBase - a.scoreBase);
  baseOrder.forEach((item, r) => { item.baseRank = r + 1; });

  const usedOrder = [...rankingBase].sort((a, b) => b.scoreUsed - a.scoreUsed);
  usedOrder.forEach((item, r) => { item.rank = r + 1; });

  const totalGlobal = rankingBase.reduce((s, x) => s + x.scoreUsed, 0);

  return { critAHP, usedWeights, altAHPs, allConsistent, ranking: usedOrder, rankingRawOrder: rankingBase, totalGlobal };
}

/* =========================================================================
   6. NAVIGASI, HEADER & AKSI GLOBAL
   ========================================================================= */
function renderNav() {
  const nav = document.getElementById('sidebar-nav');
  nav.innerHTML = NAV_ITEMS.map((item) => {
    const active = state.activeTab === item.id;
    return `
      <button onclick="switchTab('${item.id}')" class="w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
        active
          ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/25'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }">
        <svg class="h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-slate-400'}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${item.icon}</svg>
        <span class="truncate">${item.label}</span>
      </button>
    `;
  }).join('');
}

function updateHeader() {
  const model = computeFullModel();
  document.getElementById('header-case-title').textContent = state.caseData.title;
  document.getElementById('preset-select').value = state.caseData.presetKey || 'beasiswa';
  document.getElementById('decimal-select').value = String(state.decimals);

  const badge = document.getElementById('header-cr-badge');
  if (model.allConsistent) {
    badge.className = 'hidden sm:inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold font-mono-num text-emerald-700';
    badge.textContent = `✓ Konsisten (CR: ${fmt(model.critAHP.cr)})`;
  } else {
    badge.className = 'hidden sm:inline-flex items-center rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-[11px] font-semibold font-mono-num text-rose-700';
    badge.textContent = `⚠ Cek CR (${fmt(model.critAHP.cr)})`;
  }

  document.getElementById('print-case-subtitle').textContent = `Kasus: ${state.caseData.title} — ${state.caseData.description}`;
  document.getElementById('print-date').textContent = `Dicetak pada: ${new Date().toLocaleString('id-ID')}`;
}

function switchTab(tabId) {
  state.activeTab = tabId;
  toggleSidebar(false);
  renderApp();
}

function switchPreset(presetKey) {
  state.caseData = buildPreset(presetKey);
  state.activeAltCritIdx = 0;
  state.sensWeights = null;
  state.verbalPairI = 0;
  state.verbalPairJ = 1;
  saveState();
  renderApp();
  showToast(`Preset "${state.caseData.title}" berhasil dimuat.`, 'info');
}

function setDecimals(val) {
  state.decimals = Number(val) || 4;
  saveState();
  renderApp();
}

function confirmResetData() {
  openModal({
    title: 'Reset Data ke Default?',
    bodyHtml: 'Seluruh perubahan kriteria, alternatif, dan nilai matriks akan dikembalikan ke preset default <strong>Seleksi Penerima Beasiswa Prestasi</strong>.',
    actionsHtml: `
      <button onclick="closeModal()" class="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">Batal</button>
      <button onclick="doResetData()" class="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700">Ya, Reset</button>
    `,
  });
}

function doResetData() {
  localStorage.removeItem(STORAGE_KEY);
  state.caseData = buildPreset('beasiswa');
  state.sensWeights = null;
  state.activeAltCritIdx = 0;
  saveState();
  closeModal();
  renderApp();
  showToast('Data berhasil direset ke kondisi default.', 'success');
}

/* =========================================================================
   7. RENDERER PER TAB (6 MENU UTAMA)
   ========================================================================= */
function renderApp() {
  destroyCharts();
  renderNav();
  updateHeader();
  const area = document.getElementById('content-area');
  if (state.activeTab === 'dashboard') renderDashboard(area);
  else if (state.activeTab === 'model') renderModelCRUD(area);
  else if (state.activeTab === 'kriteria') renderKriteriaAHP(area);
  else if (state.activeTab === 'alternatif') renderAlternatifAHP(area);
  else if (state.activeTab === 'hasil') renderHasilSensitivitas(area);
  else if (state.activeTab === 'validasi') renderValidasiDB(area);
}

/* ---------------------- TAB 1: DASHBOARD & RINGKASAN ---------------------- */
function renderDashboard(container) {
  const model = computeFullModel();
  const top3 = model.ranking.slice(0, 3);
  const top1 = top3[0];
  const critConsistent = model.critAHP.isConsistent;
  const altConsistentCount = model.altAHPs.filter((a) => a.isConsistent).length;

  container.innerHTML = `
    <div class="tab-fade space-y-6">
      <!-- KPI Row -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div class="glass-card p-5">
          <div class="flex items-center justify-between">
            <p class="text-xs font-semibold text-slate-500">Total Kriteria</p>
            <span class="rounded-lg bg-blue-50 px-2 py-1 text-[11px] font-bold text-blue-700 font-mono-num">n = ${state.caseData.criteria.length}</span>
          </div>
          <p class="mt-2 text-2xl font-extrabold text-slate-900 font-mono-num">${state.caseData.criteria.length}</p>
          <p class="mt-1 text-[11px] text-slate-500">${state.caseData.criteria.filter(c=>c.type==='Benefit').length} Benefit · ${state.caseData.criteria.filter(c=>c.type==='Cost').length} Cost</p>
        </div>
        <div class="glass-card p-5">
          <div class="flex items-center justify-between">
            <p class="text-xs font-semibold text-slate-500">Total Alternatif</p>
            <span class="rounded-lg bg-indigo-50 px-2 py-1 text-[11px] font-bold text-indigo-700 font-mono-num">m = ${state.caseData.alternatives.length}</span>
          </div>
          <p class="mt-2 text-2xl font-extrabold text-slate-900 font-mono-num">${state.caseData.alternatives.length}</p>
          <p class="mt-1 text-[11px] text-slate-500">Kandidat aktif dievaluasi</p>
        </div>
        <div class="glass-card p-5">
          <div class="flex items-center justify-between">
            <p class="text-xs font-semibold text-slate-500">Konsistensi Global</p>
            <span class="rounded-lg px-2 py-1 text-[11px] font-bold ${model.allConsistent ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}">${model.allConsistent ? 'VALID' : 'REVISI'}</span>
          </div>
          <p class="mt-2 text-2xl font-extrabold font-mono-num ${critConsistent ? 'text-emerald-600' : 'text-rose-600'}">${fmt(model.critAHP.cr)}</p>
          <p class="mt-1 text-[11px] text-slate-500">CR Kriteria · Alt: ${altConsistentCount}/${state.caseData.criteria.length} konsisten</p>
        </div>
        <div class="glass-card p-5 border-blue-200/80 bg-gradient-to-br from-white to-blue-50/60">
          <div class="flex items-center justify-between">
            <p class="text-xs font-semibold text-blue-700">Peringkat #1 Saat Ini</p>
            <span class="rounded-lg bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">🏆 #1</span>
          </div>
          <p class="mt-2 truncate text-lg font-extrabold text-slate-900">${top1 ? top1.name : '-'}</p>
          <p class="mt-1 text-xs font-bold font-mono-num text-blue-700">${top1 ? `${(top1.scoreBase * 100).toFixed(2)}% (Skor: ${fmt(top1.scoreBase)})` : '-'}</p>
        </div>
      </div>

      <!-- Podium Top 3 -->
      <div class="glass-card p-5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 class="text-sm font-bold text-slate-900">Podium 3 Alternatif Teratas</h3>
            <p class="text-xs text-slate-500">${state.caseData.description}</p>
          </div>
          <button onclick="switchTab('hasil')" class="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-50 transition">Lihat Sintesis Lengkap →</button>
        </div>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
          ${top3.map((item, idx) => {
            const styles = [
              { ring: 'border-amber-300 bg-gradient-to-br from-amber-50/80 to-white', badge: 'bg-amber-500 text-white', label: '🥇 Juara 1' },
              { ring: 'border-slate-300 bg-gradient-to-br from-slate-50 to-white', badge: 'bg-slate-600 text-white', label: '🥈 Juara 2' },
              { ring: 'border-orange-300 bg-gradient-to-br from-orange-50/60 to-white', badge: 'bg-orange-500 text-white', label: '🥉 Juara 3' },
            ][idx];
            return `
              <div class="rounded-2xl border p-4 ${styles.ring} transition hover:shadow-md">
                <div class="flex items-center justify-between">
                  <span class="rounded-full px-2.5 py-0.5 text-[11px] font-bold ${styles.badge}">${styles.label}</span>
                  <span class="text-xs font-bold font-mono-num text-slate-500">${item.code}</span>
                </div>
                <h4 class="mt-3 text-base font-extrabold text-slate-900">${item.name}</h4>
                <div class="mt-3 flex items-end justify-between">
                  <div>
                    <p class="text-[11px] font-medium text-slate-500">Skor Global</p>
                    <p class="text-xl font-extrabold font-mono-num text-slate-900">${(item.scoreBase * 100).toFixed(2)}%</p>
                  </div>
                  <span class="text-xs font-mono-num text-slate-600 bg-white/80 border border-slate-200 rounded-lg px-2 py-1">${fmt(item.scoreBase)}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Charts Row -->
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div class="glass-card p-5">
          <h3 class="text-sm font-bold text-slate-900">Grafik Peringkat Skor Global</h3>
          <p class="text-xs text-slate-500 mb-4">Total nilai prioritas sintesis AHP (skala 0–100%).</p>
          <div class="h-72"><canvas id="chart-dash-rank"></canvas></div>
        </div>
        <div class="glass-card p-5">
          <h3 class="text-sm font-bold text-slate-900">Kontribusi Kriteria (Stacked Bar)</h3>
          <p class="text-xs text-slate-500 mb-4">Proporsi sumbangan tiap kriteria terhadap skor akhir kandidat.</p>
          <div class="h-72"><canvas id="chart-dash-stack"></canvas></div>
        </div>
      </div>

      <!-- Alur 4 Langkah Interaktif -->
      <div class="glass-card p-5">
        <h3 class="text-sm font-bold text-slate-900 mb-3">Alur Kerja Metode AHP</h3>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          ${[
            { step: '01', title: 'Data & Model', desc: 'Susun kriteria, tipe Benefit/Cost, dan alternatif.', tab: 'model' },
            { step: '02', title: 'Matriks Kriteria', desc: 'Bandingkan prioritas kriteria & uji CR ≤ 0.10.', tab: 'kriteria' },
            { step: '03', title: 'Matriks Alternatif', desc: 'Hitung bobot lokal tiap kandidat per kriteria.', tab: 'alternatif' },
            { step: '04', title: 'Ranking & Simulasi', desc: 'Sintesis global, radar chart & uji sensitivitas.', tab: 'hasil' },
          ].map((s) => `
            <button onclick="switchTab('${s.tab}')" class="group text-left rounded-xl border border-slate-200 bg-slate-50/70 p-4 hover:border-blue-400 hover:bg-blue-50/40 transition">
              <span class="font-mono-num text-xs font-extrabold text-blue-600">LANGKAH ${s.step}</span>
              <h4 class="mt-1 text-sm font-bold text-slate-900 group-hover:text-blue-700">${s.title}</h4>
              <p class="mt-1 text-[11px] text-slate-500">${s.desc}</p>
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  // Chart 1: Horizontal Bar Ranking
  const ctx1 = document.getElementById('chart-dash-rank').getContext('2d');
  chartInstances.dashRank = new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: model.ranking.map((r) => `${r.code} - ${r.name}`),
      datasets: [{
        label: 'Skor Global (%)',
        data: model.ranking.map((r) => Number((r.scoreBase * 100).toFixed(2))),
        backgroundColor: model.ranking.map((_, i) => i === 0 ? '#2563EB' : i === 1 ? '#3B82F6' : i === 2 ? '#60A5FA' : '#94A3B8'),
        borderRadius: 8,
        barThickness: 24,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { beginAtZero: true, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => v + '%' } },
        y: { grid: { display: false } },
      },
    },
  });

  // Chart 2: Stacked Bar Contributions
  const ctx2 = document.getElementById('chart-dash-stack').getContext('2d');
  chartInstances.dashStack = new Chart(ctx2, {
    type: 'bar',
    data: {
      labels: model.ranking.map((r) => r.code),
      datasets: state.caseData.criteria.map((c, k) => ({
        label: `${c.code}: ${c.name}`,
        data: model.ranking.map((r) => Number((r.contribBase[k] * 100).toFixed(2))),
        backgroundColor: CHART_COLORS[k % CHART_COLORS.length],
        borderRadius: 3,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } } },
      scales: {
        x: { stacked: true, grid: { display: false } },
        y: { stacked: true, beginAtZero: true, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => v + '%' } },
      },
    },
  });
}

/* ---------------------- TAB 2: DATA KASUS & MODEL (CRUD) ---------------------- */
function renderModelCRUD(container) {
  const { title, description, criteria, alternatives } = state.caseData;
  container.innerHTML = `
    <div class="tab-fade space-y-6">
      <!-- Identitas Kasus -->
      <div class="glass-card p-5 sm:p-6">
        <h3 class="text-sm font-bold text-slate-900 mb-4">Identitas Kasus Manajerial</h3>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Judul Kasus</label>
            <input id="case-title-input" type="text" value="${title.replace(/"/g, '&quot;')}" onchange="updateCaseMeta()" class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 focus:border-blue-500 focus:outline-none" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Deskripsi Singkat</label>
            <input id="case-desc-input" type="text" value="${description.replace(/"/g, '&quot;')}" onchange="updateCaseMeta()" class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none" />
          </div>
        </div>
      </div>

      <!-- CRUD Kriteria -->
      <div class="glass-card p-5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 class="text-sm font-bold text-slate-900">Daftar Kriteria (${criteria.length}/10)</h3>
            <p class="text-xs text-slate-500">Minimal 3 kriteria dan maksimal 10 kriteria sesuai tabel Random Index (RI) Saaty.</p>
          </div>
          <button onclick="openAddCriterionModal()" class="rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition">+ Tambah Kriteria</button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="border-b border-slate-200 text-slate-500 uppercase tracking-wider">
              <tr>
                <th class="py-2.5 px-3">Kode</th>
                <th class="py-2.5 px-3">Nama Kriteria</th>
                <th class="py-2.5 px-3">Tipe</th>
                <th class="py-2.5 px-3">Deskripsi</th>
                <th class="py-2.5 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${criteria.map((c, idx) => `
                <tr class="hover:bg-slate-50/80">
                  <td class="py-2.5 px-3 font-mono-num font-bold text-blue-700">${c.code}</td>
                  <td class="py-2.5 px-3 font-semibold text-slate-900">${c.name}</td>
                  <td class="py-2.5 px-3">
                    <span class="rounded-full px-2 py-0.5 text-[11px] font-bold ${c.type === 'Benefit' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}">${c.type}</span>
                  </td>
                  <td class="py-2.5 px-3 text-slate-600">${c.desc || '-'}</td>
                  <td class="py-2.5 px-3 text-right whitespace-nowrap">
                    <button onclick="openEditCriterionModal(${idx})" class="rounded-lg px-2 py-1 font-semibold text-blue-600 hover:bg-blue-50">Edit</button>
                    <button onclick="deleteCriterion(${idx})" class="rounded-lg px-2 py-1 font-semibold text-rose-600 hover:bg-rose-50">Hapus</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- CRUD Alternatif & Tabel Data Mentah -->
      <div class="glass-card p-5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 class="text-sm font-bold text-slate-900">Data Mentah Alternatif (Decision Matrix)</h3>
            <p class="text-xs text-slate-500">Edit nilai langsung di dalam tabel, lalu klik sinkronkan untuk membentuk matriks berpasangan alternatif konsisten.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="syncAllAltMatricesFromRaw()" class="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition">↻ Sinkronkan ke Matriks AHP</button>
            <button onclick="openAddAlternativeModal()" class="rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition">+ Tambah Alternatif</button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="border-b border-slate-200 text-slate-500 uppercase tracking-wider">
              <tr>
                <th class="py-2.5 px-3">Kode</th>
                <th class="py-2.5 px-3 min-w-[160px]">Nama Alternatif</th>
                ${criteria.map((c) => `<th class="py-2.5 px-3 text-center whitespace-nowrap">${c.code}: ${c.name}<br><span class="text-[10px] font-normal lowercase ${c.type==='Cost'?'text-amber-600':'text-emerald-600'}">(${c.type})</span></th>`).join('')}
                <th class="py-2.5 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${alternatives.map((a, aIdx) => `
                <tr class="hover:bg-slate-50/80">
                  <td class="py-2 px-3 font-mono-num font-bold text-indigo-700">${a.code}</td>
                  <td class="py-2 px-3">
                    <input type="text" value="${a.name.replace(/"/g, '&quot;')}" onchange="updateAltName(${aIdx}, this.value)" class="w-full rounded-lg border border-transparent bg-transparent px-2 py-1 font-semibold text-slate-900 hover:border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none" />
                  </td>
                  ${criteria.map((_, cIdx) => `
                    <td class="py-2 px-2 text-center">
                      <input type="number" step="any" value="${a.values[cIdx] ?? 0}" onchange="updateAltRawValue(${aIdx}, ${cIdx}, this.value)" class="w-20 rounded-lg border border-slate-200 bg-white px-2 py-1 text-center font-mono-num text-xs focus:border-blue-500 focus:outline-none" />
                    </td>
                  `).join('')}
                  <td class="py-2 px-3 text-right whitespace-nowrap">
                    <button onclick="deleteAlternative(${aIdx})" class="rounded-lg px-2 py-1 font-semibold text-rose-600 hover:bg-rose-50">Hapus</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function updateCaseMeta() {
  state.caseData.title = document.getElementById('case-title-input').value.trim() || 'Kasus SPK AHP';
  state.caseData.description = document.getElementById('case-desc-input').value.trim();
  saveState();
  updateHeader();
  showToast('Identitas kasus diperbarui.', 'info');
}

function openAddCriterionModal() {
  if (state.caseData.criteria.length >= 10) {
    showToast('Maksimal 10 kriteria sesuai tabel RI Saaty.', 'warning');
    return;
  }
  openModal({
    title: 'Tambah Kriteria Baru',
    bodyHtml: `
      <div class="space-y-3">
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Nama Kriteria</label>
          <input id="m-crit-name" type="text" placeholder="Contoh: Pengalaman Kerja" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Tipe Atribut</label>
          <select id="m-crit-type" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
            <option value="Benefit">Benefit (semakin besar semakin baik)</option>
            <option value="Cost">Cost (semakin kecil semakin baik)</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Deskripsi</label>
          <input id="m-crit-desc" type="text" placeholder="Keterangan singkat satuan/rentang" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
        </div>
      </div>
    `,
    actionsHtml: `
      <button onclick="closeModal()" class="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">Batal</button>
      <button onclick="doAddCriterion()" class="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700">Simpan</button>
    `,
  });
}

function doAddCriterion() {
  const name = document.getElementById('m-crit-name').value.trim();
  if (!name) { showToast('Nama kriteria wajib diisi.', 'warning'); return; }
  const type = document.getElementById('m-crit-type').value;
  const desc = document.getElementById('m-crit-desc').value.trim();
  const n = state.caseData.criteria.length;
  state.caseData.criteria.push({ code: `C${n + 1}`, name, type, desc });
  state.caseData.alternatives.forEach((a) => a.values.push(50));
  // Expand critMatrix
  state.caseData.critMatrix.forEach((row) => row.push(1));
  state.caseData.critMatrix.push(Array(n + 1).fill(1));
  // Add identity alt matrix
  state.caseData.altMatrices.push(createIdentityMatrix(state.caseData.alternatives.length));
  state.sensWeights = null;
  saveState();
  closeModal();
  renderApp();
  showToast(`Kriteria "${name}" berhasil ditambahkan.`, 'success');
}

function openEditCriterionModal(idx) {
  const c = state.caseData.criteria[idx];
  openModal({
    title: `Edit Kriteria ${c.code}`,
    bodyHtml: `
      <div class="space-y-3">
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Nama Kriteria</label>
          <input id="m-crit-name" type="text" value="${c.name.replace(/"/g, '&quot;')}" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Tipe Atribut</label>
          <select id="m-crit-type" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
            <option value="Benefit" ${c.type === 'Benefit' ? 'selected' : ''}>Benefit</option>
            <option value="Cost" ${c.type === 'Cost' ? 'selected' : ''}>Cost</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Deskripsi</label>
          <input id="m-crit-desc" type="text" value="${(c.desc || '').replace(/"/g, '&quot;')}" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
        </div>
      </div>
    `,
    actionsHtml: `
      <button onclick="closeModal()" class="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">Batal</button>
      <button onclick="doEditCriterion(${idx})" class="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700">Simpan</button>
    `,
  });
}

function doEditCriterion(idx) {
  const name = document.getElementById('m-crit-name').value.trim();
  if (!name) { showToast('Nama kriteria wajib diisi.', 'warning'); return; }
  state.caseData.criteria[idx].name = name;
  state.caseData.criteria[idx].type = document.getElementById('m-crit-type').value;
  state.caseData.criteria[idx].desc = document.getElementById('m-crit-desc').value.trim();
  saveState();
  closeModal();
  renderApp();
  showToast('Kriteria berhasil diperbarui.', 'success');
}

function deleteCriterion(idx) {
  if (state.caseData.criteria.length <= 3) {
    showToast('Minimal harus ada 3 kriteria.', 'warning');
    return;
  }
  state.caseData.criteria.splice(idx, 1);
  state.caseData.criteria.forEach((c, i) => { c.code = `C${i + 1}`; });
  state.caseData.alternatives.forEach((a) => a.values.splice(idx, 1));
  state.caseData.critMatrix.splice(idx, 1);
  state.caseData.critMatrix.forEach((row) => row.splice(idx, 1));
  state.caseData.altMatrices.splice(idx, 1);
  state.activeAltCritIdx = Math.min(state.activeAltCritIdx, state.caseData.criteria.length - 1);
  state.sensWeights = null;
  saveState();
  renderApp();
  showToast('Kriteria dihapus.', 'info');
}

function openAddAlternativeModal() {
  openModal({
    title: 'Tambah Alternatif Baru',
    bodyHtml: `
      <div>
        <label class="block text-xs font-semibold text-slate-600 mb-1">Nama Alternatif / Kandidat</label>
        <input id="m-alt-name" type="text" placeholder="Contoh: Bagas Pratama" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
      </div>
    `,
    actionsHtml: `
      <button onclick="closeModal()" class="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">Batal</button>
      <button onclick="doAddAlternative()" class="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700">Simpan</button>
    `,
  });
}

function doAddAlternative() {
  const name = document.getElementById('m-alt-name').value.trim();
  if (!name) { showToast('Nama alternatif wajib diisi.', 'warning'); return; }
  const m = state.caseData.alternatives.length;
  state.caseData.alternatives.push({
    code: `A${m + 1}`,
    name,
    values: state.caseData.criteria.map((c) => c.type === 'Cost' ? 2 : 80),
  });
  state.caseData.altMatrices.forEach((mat) => {
    mat.forEach((row) => row.push(1));
    mat.push(Array(m + 1).fill(1));
  });
  saveState();
  closeModal();
  renderApp();
  showToast(`Alternatif "${name}" ditambahkan.`, 'success');
}

function deleteAlternative(idx) {
  if (state.caseData.alternatives.length <= 2) {
    showToast('Minimal harus ada 2 alternatif.', 'warning');
    return;
  }
  state.caseData.alternatives.splice(idx, 1);
  state.caseData.alternatives.forEach((a, i) => { a.code = `A${i + 1}`; });
  state.caseData.altMatrices.forEach((mat) => {
    mat.splice(idx, 1);
    mat.forEach((row) => row.splice(idx, 1));
  });
  saveState();
  renderApp();
  showToast('Alternatif dihapus.', 'info');
}

function updateAltName(idx, val) {
  state.caseData.alternatives[idx].name = val.trim() || state.caseData.alternatives[idx].code;
  saveState();
  updateHeader();
}

function updateAltRawValue(aIdx, cIdx, val) {
  state.caseData.alternatives[aIdx].values[cIdx] = Number(val) || 0;
  saveState();
}

function syncAllAltMatricesFromRaw() {
  state.caseData.altMatrices = state.caseData.criteria.map((c, cIdx) =>
    generateConsistentMatrixFromRaw(state.caseData.alternatives.map((a) => a.values[cIdx]), c.type)
  );
  saveState();
  renderApp();
  showToast('Seluruh matriks alternatif berhasil disinkronkan dari data mentah!', 'success');
}

/* ---------------------- TAB 3: MATRIKS KRITERIA (AHP) ---------------------- */
function renderKriteriaAHP(container) {
  const { criteria, critMatrix } = state.caseData;
  const n = criteria.length;
  const res = computeAHP(critMatrix);
  const vi = Math.min(state.verbalPairI, n - 1);
  const vj = Math.min(state.verbalPairJ, n - 1);
  const curVal = critMatrix[vi][vj];
  const sliderPos = SAATY_OPTIONS.findIndex((o) => Math.abs(o.val - closestSaatyValue(curVal)) < 1e-4);

  container.innerHTML = `
    <div class="tab-fade space-y-6">
      <!-- Status & Verbal Assistant -->
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div class="glass-card p-5 lg:col-span-2">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h3 class="text-sm font-bold text-slate-900">Asisten Perbandingan Verbal</h3>
              <p class="text-xs text-slate-500">Pilih pasangan kriteria dan geser slider menggunakan bahasa alami.</p>
            </div>
            <button onclick="fixCriteriaExample()" class="rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition">Normalisasi Otomatis / Perbaiki Contoh</button>
          </div>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 mb-4">
            <select onchange="setVerbalPair('i', this.value)" class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold">
              ${criteria.map((c, idx) => `<option value="${idx}" ${idx === vi ? 'selected' : ''}>${c.code}: ${c.name}</option>`).join('')}
            </select>
            <select onchange="setVerbalPair('j', this.value)" class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold">
              ${criteria.map((c, idx) => `<option value="${idx}" ${idx === vj ? 'selected' : ''}>${c.code}: ${c.name}</option>`).join('')}
            </select>
          </div>
          <div class="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <input type="range" min="0" max="16" step="1" value="${sliderPos >= 0 ? sliderPos : 8}" oninput="applyVerbalSlider(this.value)" class="w-full" />
            <p class="mt-2 text-center text-xs font-semibold text-slate-800">
              <span class="text-blue-700">${criteria[vi].code} (${criteria[vi].name})</span>
              — <span class="font-mono-num">${(SAATY_OPTIONS[sliderPos >= 0 ? sliderPos : 8] || SAATY_OPTIONS[8]).label}</span> —
              <span class="text-indigo-700">${criteria[vj].code} (${criteria[vj].name})</span>
            </p>
          </div>
        </div>

        <!-- Gauge Status CR -->
        <div class="glass-card p-5 flex flex-col justify-between ${res.isConsistent ? 'border-emerald-200 bg-gradient-to-br from-white to-emerald-50/50' : 'border-rose-200 bg-gradient-to-br from-white to-rose-50/50'}">
          <div>
            <p class="text-xs font-semibold text-slate-500">Uji Konsistensi (Saaty CR)</p>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-3xl font-extrabold font-mono-num ${res.isConsistent ? 'text-emerald-600' : 'text-rose-600'}">${fmt(res.cr)}</span>
              <span class="text-xs font-semibold text-slate-500">/ batas 0.1000</span>
            </div>
            <div class="mt-3 h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <div class="h-full rounded-full transition-all duration-300 ${res.isConsistent ? 'bg-emerald-500' : 'bg-rose-500'}" style="width: ${Math.min(100, (res.cr / 0.2) * 100)}%"></div>
            </div>
          </div>
          <div class="mt-4 rounded-xl p-3 text-xs font-semibold ${res.isConsistent ? 'bg-emerald-100/80 text-emerald-800' : 'bg-rose-100/80 text-rose-800'}">
            ${res.isConsistent ? '✓ Matriks KONSISTEN (CR ≤ 0.10). Bobot dapat digunakan untuk sintesis.' : '⚠ Matriks TIDAK KONSISTEN (CR > 0.10). Harap perbaiki nilai perbandingan berpasangan.'}
          </div>
        </div>
      </div>

      <!-- 1. Matriks Perbandingan Berpasangan -->
      <div class="glass-card p-5 sm:p-6">
        <h3 class="text-sm font-bold text-slate-900 mb-1">1. Matriks Perbandingan Berpasangan Kriteria (${n}×${n})</h3>
        <p class="text-xs text-slate-500 mb-4">Ubah nilai pada segitiga atas (biru); segitiga bawah otomatis terisi resiprokal ($1/a_{ij}$).</p>
        <div class="overflow-x-auto">
          <table class="w-full text-center text-xs font-mono-num">
            <thead>
              <tr class="border-b border-slate-200 text-slate-600 font-sans">
                <th class="p-2 text-left">Kriteria</th>
                ${criteria.map((c) => `<th class="p-2">${c.code}</th>`).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${criteria.map((rowC, i) => `
                <tr>
                  <td class="p-2 text-left font-sans font-bold text-slate-800 whitespace-nowrap">${rowC.code} <span class="font-normal text-slate-500">(${rowC.name})</span></td>
                  ${criteria.map((_, j) => {
                    if (i === j) return `<td class="p-2 bg-slate-100/80 font-bold text-slate-500">1</td>`;
                    if (i < j) {
                      const cur = closestSaatyValue(critMatrix[i][j]);
                      return `<td class="p-1.5 bg-blue-50/40">
                        <select onchange="updateCritPair(${i}, ${j}, this.value)" class="w-28 rounded-lg border border-blue-200 bg-white px-1.5 py-1 text-[11px] font-semibold text-blue-900 focus:border-blue-500 focus:outline-none">
                          ${SAATY_OPTIONS.map((o) => `<option value="${o.val}" ${Math.abs(o.val - cur) < 1e-4 ? 'selected' : ''}>${o.label.split(' — ')[0]}</option>`).join('')}
                        </select>
                      </td>`;
                    }
                    return `<td class="p-2 text-slate-500">${formatRatioFraction(critMatrix[i][j])}</td>`;
                  }).join('')}
                </tr>
              `).join('')}
              <tr class="bg-slate-50 font-bold text-slate-900 border-t border-slate-200">
                <td class="p-2 text-left font-sans">Jumlah Kolom (S<sub>j</sub>)</td>
                ${res.colSums.map((s) => `<td class="p-2">${fmt(s)}</td>`).join('')}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 2. Matriks Normalisasi & Bobot Prioritas -->
      <div class="glass-card p-5 sm:p-6">
        <h3 class="text-sm font-bold text-slate-900 mb-3">2. Matriks Normalisasi & Vektor Prioritas (Bobot w<sub>i</sub>)</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-center text-xs font-mono-num">
            <thead>
              <tr class="border-b border-slate-200 text-slate-600 font-sans">
                <th class="p-2 text-left">Kriteria</th>
                ${criteria.map((c) => `<th class="p-2">${c.code}</th>`).join('')}
                <th class="p-2 bg-blue-50 text-blue-900">Bobot (w<sub>i</sub>)</th>
                <th class="p-2 bg-blue-50 text-blue-900">%</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${criteria.map((c, i) => `
                <tr>
                  <td class="p-2 text-left font-sans font-bold text-slate-800">${c.code}</td>
                  ${res.normMatrix[i].map((v) => `<td class="p-2 text-slate-600">${fmt(v)}</td>`).join('')}
                  <td class="p-2 bg-blue-50/50 font-bold text-blue-800">${fmt(res.weights[i])}</td>
                  <td class="p-2 bg-blue-50/50 font-bold text-blue-700">${(res.weights[i] * 100).toFixed(2)}%</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- 3. Uji Konsistensi Detail -->
      <div class="glass-card p-5 sm:p-6">
        <h3 class="text-sm font-bold text-slate-900 mb-3">3. Perhitungan Eigenvalue (&lambda;<sub>max</sub>), CI, RI, dan CR</h3>
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div class="lg:col-span-2 overflow-x-auto">
            <table class="w-full text-center text-xs font-mono-num">
              <thead>
                <tr class="border-b border-slate-200 text-slate-600 font-sans">
                  <th class="p-2 text-left">Kriteria</th>
                  <th class="p-2">Bobot (w<sub>i</sub>)</th>
                  <th class="p-2">Weighted Sum (Aw)<sub>i</sub></th>
                  <th class="p-2">&lambda;<sub>i</sub> = (Aw)<sub>i</sub> / w<sub>i</sub></th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${criteria.map((c, i) => `
                  <tr>
                    <td class="p-2 text-left font-sans font-bold text-slate-800">${c.code}: ${c.name}</td>
                    <td class="p-2">${fmt(res.weights[i])}</td>
                    <td class="p-2">${fmt(res.aw[i])}</td>
                    <td class="p-2 font-bold text-slate-900">${fmt(res.lambdas[i])}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-xs font-mono-num">
            <div class="flex justify-between"><span class="font-sans text-slate-600">&lambda;<sub>max</sub></span><span class="font-bold text-slate-900">${fmt(res.lambdaMax)}</span></div>
            <div class="flex justify-between"><span class="font-sans text-slate-600">CI = (&lambda;<sub>max</sub> − n)/(n−1)</span><span class="font-bold text-slate-900">${fmt(res.ci)}</span></div>
            <div class="flex justify-between"><span class="font-sans text-slate-600">RI (n = ${n})</span><span class="font-bold text-slate-900">${res.ri.toFixed(2)}</span></div>
            <div class="flex justify-between border-t border-slate-200 pt-2"><span class="font-sans font-bold text-slate-900">CR = CI / RI</span><span class="font-extrabold ${res.isConsistent ? 'text-emerald-600' : 'text-rose-600'}">${fmt(res.cr)}</span></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function updateCritPair(i, j, val) {
  const num = Number(val);
  state.caseData.critMatrix[i][j] = num;
  state.caseData.critMatrix[j][i] = 1 / num;
  state.sensWeights = null;
  saveState();
  renderApp();
}

function setVerbalPair(which, val) {
  if (which === 'i') state.verbalPairI = Number(val);
  else state.verbalPairJ = Number(val);
  renderApp();
}

function applyVerbalSlider(pos) {
  const opt = SAATY_OPTIONS[Number(pos)];
  const i = state.verbalPairI;
  const j = state.verbalPairJ;
  if (i === j) return;
  state.caseData.critMatrix[i][j] = opt.val;
  state.caseData.critMatrix[j][i] = 1 / opt.val;
  state.sensWeights = null;
  saveState();
  renderApp();
}

function fixCriteriaExample() {
  const n = state.caseData.criteria.length;
  const base = [1, 2, 3, 4, 5, 6, 7, 8, 9, 9];
  const mat = createIdentityMatrix(n);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const v = Math.min(9, base[j - i] || 2);
      mat[i][j] = v;
      mat[j][i] = 1 / v;
    }
  }
  state.caseData.critMatrix = mat;
  state.sensWeights = null;
  saveState();
  renderApp();
  showToast('Matriks kriteria diperbaiki ke contoh yang konsisten (CR ≤ 0.10).', 'success');
}

/* ---------------------- TAB 4: MATRIKS ALTERNATIF (AHP) ---------------------- */
function renderAlternatifAHP(container) {
  const { criteria, alternatives, altMatrices } = state.caseData;
  const k = Math.min(state.activeAltCritIdx, criteria.length - 1);
  const activeCrit = criteria[k];
  const mat = altMatrices[k] || createIdentityMatrix(alternatives.length);
  const res = computeAHP(mat);

  container.innerHTML = `
    <div class="tab-fade space-y-6">
      <!-- Sub-tab Selector Kriteria -->
      <div class="glass-card p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 class="text-sm font-bold text-slate-900">Pilih Kriteria untuk Matriks Alternatif</h3>
          <div class="flex flex-wrap gap-2">
            <button onclick="autoComputeAltMatrix(${k})" class="rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition">Auto-Hitung ${activeCrit.code}</button>
            <button onclick="syncAllAltMatricesFromRaw()" class="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 transition">Auto-Hitung Semua Kriteria</button>
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          ${criteria.map((c, idx) => {
            const cRes = computeAHP(altMatrices[idx] || createIdentityMatrix(alternatives.length));
            const active = idx === k;
            return `
              <button onclick="selectAltCrit(${idx})" class="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                active
                  ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }">
                <span>${c.code}: ${c.name}</span>
                <span class="rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  cRes.isConsistent
                    ? (active ? 'bg-emerald-400/30 text-white' : 'bg-emerald-50 text-emerald-700')
                    : 'bg-rose-500 text-white'
                }">${cRes.isConsistent ? '✓' : '⚠'}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Matriks Berpasangan Alternatif -->
      <div class="glass-card p-5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 class="text-sm font-bold text-slate-900">Matriks Perbandingan Alternatif — ${activeCrit.code}: ${activeCrit.name} (${activeCrit.type})</h3>
            <p class="text-xs text-slate-500">Bobot lokal (v<sub>ik</sub>) & konsistensi rasio untuk kriteria ${activeCrit.code}.</p>
          </div>
          <span class="rounded-full px-3 py-1 text-xs font-bold font-mono-num ${res.isConsistent ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}">
            &lambda;<sub>max</sub>: ${fmt(res.lambdaMax)} · CI: ${fmt(res.ci)} · CR: ${fmt(res.cr)}
          </span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-center text-xs font-mono-num">
            <thead>
              <tr class="border-b border-slate-200 text-slate-600 font-sans">
                <th class="p-2 text-left">Alternatif</th>
                ${alternatives.map((a) => `<th class="p-2">${a.code}</th>`).join('')}
                <th class="p-2 bg-blue-50 text-blue-900">Bobot Lokal (v<sub>i,${k+1}</sub>)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${alternatives.map((rowA, i) => `
                <tr>
                  <td class="p-2 text-left font-sans font-bold text-slate-800 whitespace-nowrap">${rowA.code} <span class="font-normal text-slate-500">${rowA.name}</span></td>
                  ${alternatives.map((_, j) => {
                    if (i === j) return `<td class="p-2 bg-slate-100/80 text-slate-500">1</td>`;
                    if (i < j) {
                      return `<td class="p-1.5 bg-blue-50/30">
                        <input type="number" step="0.01" min="0.11" max="9" value="${Number(mat[i][j]).toFixed(2)}" onchange="updateAltPair(${k}, ${i}, ${j}, this.value)" class="w-20 rounded-lg border border-blue-200 bg-white px-2 py-1 text-center text-[11px] font-semibold text-blue-900 focus:border-blue-500 focus:outline-none" />
                      </td>`;
                    }
                    return `<td class="p-2 text-slate-500">${Number(mat[i][j]).toFixed(3)}</td>`;
                  }).join('')}
                  <td class="p-2 bg-blue-50/50 font-bold text-blue-800">${fmt(res.weights[i])}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function selectAltCrit(idx) {
  state.activeAltCritIdx = idx;
  renderApp();
}

function updateAltPair(k, i, j, val) {
  let num = Number(val);
  if (!isFinite(num) || num <= 0) num = 1;
  num = Math.min(9, Math.max(1 / 9, num));
  state.caseData.altMatrices[k][i][j] = num;
  state.caseData.altMatrices[k][j][i] = 1 / num;
  saveState();
  renderApp();
}

function autoComputeAltMatrix(k) {
  const c = state.caseData.criteria[k];
  state.caseData.altMatrices[k] = generateConsistentMatrixFromRaw(
    state.caseData.alternatives.map((a) => a.values[k]),
    c.type
  );
  saveState();
  renderApp();
  showToast(`Matriks alternatif ${c.code} berhasil dihitung dari data mentah.`, 'success');
}

/* ---------------------- TAB 5: HASIL RANKING & SENSITIVITAS ---------------------- */
function renderHasilSensitivitas(container) {
  const model = computeFullModel(state.sensWeights);
  const { criteria } = state.caseData;
  const top3 = model.ranking.slice(0, 3);

  container.innerHTML = `
    <div class="tab-fade space-y-6">
      <!-- Tabel Sintesis Global -->
      <div class="glass-card p-5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 class="text-sm font-bold text-slate-900">Tabel Sintesis Global & Perankingan Akhir</h3>
            <p class="text-xs text-slate-500">Total Validasi &sum; V<sub>i</sub> = <span class="font-mono-num font-bold text-emerald-700">${fmt(model.totalGlobal)}</span></p>
          </div>
          <div class="no-print flex flex-wrap gap-2">
            <button onclick="exportCSV()" class="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">Export CSV</button>
            <button onclick="exportJSON()" class="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">Export JSON</button>
            <button onclick="window.print()" class="rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700">Cetak Laporan</button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-center text-xs font-mono-num">
            <thead>
              <tr class="border-b border-slate-200 text-slate-600 font-sans">
                <th class="p-2.5 text-left">Peringkat</th>
                <th class="p-2.5 text-left">Alternatif</th>
                ${criteria.map((c, k) => `<th class="p-2.5">${c.code}<br><span class="text-[10px] font-mono-num text-blue-600">(${(model.usedWeights[k]*100).toFixed(1)}%)</span></th>`).join('')}
                <th class="p-2.5 bg-blue-50 text-blue-900">Skor Global</th>
                <th class="p-2.5 bg-blue-50 text-blue-900">%</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${model.ranking.map((r) => {
                const diff = r.baseRank - r.rank;
                const deltaBadge = state.sensWeights
                  ? (diff > 0 ? `<span class="ml-1 text-emerald-600 font-bold">↑${diff}</span>` : diff < 0 ? `<span class="ml-1 text-rose-600 font-bold">↓${Math.abs(diff)}</span>` : `<span class="ml-1 text-slate-400">−</span>`)
                  : '';
                const medal = r.rank === 1 ? '🥇 #1' : r.rank === 2 ? '🥈 #2' : r.rank === 3 ? '🥉 #3' : `#${r.rank}`;
                return `
                  <tr class="${r.rank === 1 ? 'bg-amber-50/40' : 'hover:bg-slate-50/70'}">
                    <td class="p-2.5 text-left font-sans font-bold text-slate-900 whitespace-nowrap">${medal}${deltaBadge}</td>
                    <td class="p-2.5 text-left font-sans font-semibold text-slate-900 whitespace-nowrap">${r.code} — ${r.name}</td>
                    ${r.contribUsed.map((val) => `<td class="p-2.5 text-slate-600">${fmt(val)}</td>`).join('')}
                    <td class="p-2.5 bg-blue-50/50 font-bold text-blue-800">${fmt(r.scoreUsed)}</td>
                    <td class="p-2.5 bg-blue-50/50 font-bold text-blue-700">${(r.scoreUsed * 100).toFixed(2)}%</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- What-If Sensitivity Simulator -->
      <div class="glass-card p-5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 class="text-sm font-bold text-slate-900">Analisis Sensitivitas ("What-If Simulator")</h3>
            <p class="text-xs text-slate-500">Geser bobot kriteria (auto-normalize 100%) untuk menguji ketahanan peringkat alternatif.</p>
          </div>
          <button onclick="resetSensitivity()" class="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">Kembalikan ke Bobot AHP</button>
        </div>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          ${criteria.map((c, k) => {
            const pct = (model.usedWeights[k] * 100).toFixed(1);
            return `
              <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <div class="flex items-center justify-between text-xs mb-2">
                  <span class="font-bold text-slate-800 truncate">${c.code}: ${c.name}</span>
                  <span class="font-mono-num font-bold text-blue-700">${pct}%</span>
                </div>
                <input type="range" min="1" max="100" step="1" value="${Math.round(model.usedWeights[k] * 100)}" oninput="updateSensSlider(${k}, this.value)" class="w-full" />
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Visualisasi Stacked Bar & Radar -->
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div class="glass-card p-5">
          <h3 class="text-sm font-bold text-slate-900 mb-3">Kontribusi Kriteria (Stacked Bar)</h3>
          <div class="h-72"><canvas id="chart-res-stack"></canvas></div>
        </div>
        <div class="glass-card p-5">
          <h3 class="text-sm font-bold text-slate-900 mb-3">Perbandingan Top 3 Alternatif (Radar Chart)</h3>
          <div class="h-72"><canvas id="chart-res-radar"></canvas></div>
        </div>
      </div>
    </div>
  `;

  // Stacked Bar
  chartInstances.resStack = new Chart(document.getElementById('chart-res-stack').getContext('2d'), {
    type: 'bar',
    data: {
      labels: model.ranking.map((r) => `${r.code}`),
      datasets: criteria.map((c, k) => ({
        label: c.code,
        data: model.ranking.map((r) => Number((r.contribUsed[k] * 100).toFixed(2))),
        backgroundColor: CHART_COLORS[k % CHART_COLORS.length],
        borderRadius: 3,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 10 } } },
      scales: { x: { stacked: true }, y: { stacked: true, ticks: { callback: (v) => v + '%' } } },
    },
  });

  // Radar Top 3
  chartInstances.resRadar = new Chart(document.getElementById('chart-res-radar').getContext('2d'), {
    type: 'radar',
    data: {
      labels: criteria.map((c) => `${c.code}: ${c.name.slice(0, 12)}`),
      datasets: top3.map((item, i) => ({
        label: `${item.code} - ${item.name}`,
        data: item.localWeights.map((v) => Number((v * 100).toFixed(2))),
        borderColor: CHART_COLORS[i],
        backgroundColor: CHART_COLORS[i] + '25',
        borderWidth: 2,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 10 } } },
      scales: { r: { beginAtZero: true } },
    },
  });
}

function updateSensSlider(k, val) {
  const base = state.sensWeights ? [...state.sensWeights] : [...computeAHP(state.caseData.critMatrix).weights];
  base[k] = Math.max(0.01, Number(val) / 100);
  const sum = base.reduce((a, b) => a + b, 0);
  state.sensWeights = base.map((w) => w / sum);
  renderApp();
}

function resetSensitivity() {
  state.sensWeights = null;
  renderApp();
  showToast('Bobot dikembalikan ke hasil perhitungan AHP asli.', 'info');
}

/* ---------------------- TAB 6: VALIDASI, UJI SISTEM & SKEMA DB ---------------------- */
function runUnitTests() {
  const model = computeFullModel();
  const { critMatrix } = state.caseData;

  // Test 1: Reciprocal & Diagonal
  let maxRecipErr = 0;
  for (let i = 0; i < critMatrix.length; i++) {
    maxRecipErr = Math.max(maxRecipErr, Math.abs(critMatrix[i][i] - 1));
    for (let j = i + 1; j < critMatrix.length; j++) {
      maxRecipErr = Math.max(maxRecipErr, Math.abs(critMatrix[i][j] * critMatrix[j][i] - 1));
    }
  }

  // Test 2: Normalization sum w_i = 1
  const sumW = model.critAHP.weights.reduce((a, b) => a + b, 0);
  const errSumW = Math.abs(sumW - 1);

  // Test 3: Global score sum V_i = 1
  const errGlobal = Math.abs(model.totalGlobal - 1);

  // Test 4: Textbook Saaty 3x3 Benchmark
  const benchMat = [
    [1,   3,   5],
    [1/3, 1,   3],
    [1/5, 1/3, 1],
  ];
  const benchRes = computeAHP(benchMat);
  const benchErr = Math.abs(benchRes.lambdaMax - 3.0385);

  // Test 5: Inconsistent Matrix Detection
  const inconMat = [
    [1,   9,   1/9],
    [1/9, 1,   9],
    [9,   1/9, 1],
  ];
  const inconRes = computeAHP(inconMat);

  // Test 6: Edge Case n = 2
  const edgeMat = [[1, 3], [1/3, 1]];
  const edgeRes = computeAHP(edgeMat);

  return [
    { name: 'Sifat Resiprokal & Diagonal (a_ij · a_ji = 1)', expected: '1.0000', actual: (1 + maxRecipErr).toFixed(4), err: maxRecipErr, pass: maxRecipErr <= 0.0001 },
    { name: 'Normalisasi Bobot Kriteria (Σw_i = 1)', expected: '1.0000', actual: sumW.toFixed(4), err: errSumW, pass: errSumW <= 0.0001 },
    { name: 'Validasi Total Skor Global (ΣV_i = 1)', expected: '1.0000', actual: model.totalGlobal.toFixed(4), err: errGlobal, pass: errGlobal <= 0.0001 },
    { name: 'Benchmark Saaty 3×3 (λ_max klasik)', expected: '3.0385', actual: benchRes.lambdaMax.toFixed(4), err: benchErr, pass: benchErr <= 0.002 },
    { name: 'Deteksi Matriks Tidak Konsisten (CR > 0.10)', expected: '> 0.1000', actual: inconRes.cr.toFixed(4), err: 0, pass: inconRes.cr > 0.10 },
    { name: 'Kasus Batas n = 2 (CI = 0, CR = 0)', expected: '0.0000', actual: edgeRes.cr.toFixed(4), err: Math.abs(edgeRes.cr), pass: edgeRes.ci === 0 && edgeRes.cr === 0 },
  ];
}

function generateSQLScript() {
  const { title, description, criteria, alternatives, critMatrix } = state.caseData;
  const model = computeFullModel();
  const esc = (s) => String(s || '').replace(/'/g, "''");
  let sql = `-- Skema Basis Data SPK AHP Studio (MySQL)\n-- Kasus: ${title}\n\n`;
  sql += `CREATE TABLE kasus (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  judul VARCHAR(150) NOT NULL,\n  deskripsi TEXT,\n  cr_kriteria DECIMAL(10,6) DEFAULT 0,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\n`;
  sql += `CREATE TABLE kriteria (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  kasus_id INT NOT NULL,\n  kode VARCHAR(10) NOT NULL,\n  nama VARCHAR(120) NOT NULL,\n  tipe ENUM('Benefit','Cost') NOT NULL,\n  bobot DECIMAL(10,6) DEFAULT 0,\n  FOREIGN KEY (kasus_id) REFERENCES kasus(id) ON DELETE CASCADE\n);\n\n`;
  sql += `CREATE TABLE alternatif (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  kasus_id INT NOT NULL,\n  kode VARCHAR(10) NOT NULL,\n  nama VARCHAR(120) NOT NULL,\n  FOREIGN KEY (kasus_id) REFERENCES kasus(id) ON DELETE CASCADE\n);\n\n`;
  sql += `CREATE TABLE nilai_mentah (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  alternatif_id INT NOT NULL,\n  kriteria_id INT NOT NULL,\n  nilai DECIMAL(12,4) NOT NULL,\n  FOREIGN KEY (alternatif_id) REFERENCES alternatif(id) ON DELETE CASCADE,\n  FOREIGN KEY (kriteria_id) REFERENCES kriteria(id) ON DELETE CASCADE\n);\n\n`;
  sql += `CREATE TABLE hasil_perankingan (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  kasus_id INT NOT NULL,\n  alternatif_id INT NOT NULL,\n  skor_global DECIMAL(10,6) NOT NULL,\n  peringkat INT NOT NULL,\n  FOREIGN KEY (kasus_id) REFERENCES kasus(id) ON DELETE CASCADE,\n  FOREIGN KEY (alternatif_id) REFERENCES alternatif(id) ON DELETE CASCADE\n);\n\n`;
  sql += `-- INSERT Data Aktif Saat Ini\n`;
  sql += `INSERT INTO kasus (id, judul, deskripsi, cr_kriteria) VALUES (1, '${esc(title)}', '${esc(description)}', ${model.critAHP.cr.toFixed(6)});\n`;
  criteria.forEach((c, i) => {
    sql += `INSERT INTO kriteria (id, kasus_id, kode, nama, tipe, bobot) VALUES (${i + 1}, 1, '${esc(c.code)}', '${esc(c.name)}', '${c.type}', ${model.critAHP.weights[i].toFixed(6)});\n`;
  });
  alternatives.forEach((a, i) => {
    sql += `INSERT INTO alternatif (id, kasus_id, kode, nama) VALUES (${i + 1}, 1, '${esc(a.code)}', '${esc(a.name)}');\n`;
  });
  model.ranking.forEach((r) => {
    sql += `INSERT INTO hasil_perankingan (kasus_id, alternatif_id, skor_global, peringkat) VALUES (1, ${r.idx + 1}, ${r.scoreBase.toFixed(6)}, ${r.baseRank});\n`;
  });
  return sql;
}

function renderValidasiDB(container) {
  const tests = runUnitTests();
  const sql = generateSQLScript();

  container.innerHTML = `
    <div class="tab-fade space-y-6">
      <!-- Unit Test Runner -->
      <div class="glass-card p-5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 class="text-sm font-bold text-slate-900">1. Pengujian Otomatis Mesin AHP (Unit Test Runner)</h3>
            <p class="text-xs text-slate-500">Verifikasi ketepatan algoritma terhadap sifat matriks & benchmark buku teks Saaty.</p>
          </div>
          <button onclick="renderApp(); showToast('Seluruh pengujian otomatis selesai dijalankan.', 'success');" class="rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700">↻ Jalankan Ulang Tes</button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="border-b border-slate-200 text-slate-500 uppercase tracking-wider">
              <tr>
                <th class="p-2.5">Kasus Uji</th>
                <th class="p-2.5 text-center">Ekspektasi</th>
                <th class="p-2.5 text-center">Aktual</th>
                <th class="p-2.5 text-center">Selisih Error</th>
                <th class="p-2.5 text-center">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 font-mono-num">
              ${tests.map((t) => `
                <tr>
                  <td class="p-2.5 font-sans font-semibold text-slate-800">${t.name}</td>
                  <td class="p-2.5 text-center text-slate-600">${t.expected}</td>
                  <td class="p-2.5 text-center font-bold text-slate-900">${t.actual}</td>
                  <td class="p-2.5 text-center text-slate-500">${t.err.toFixed(6)}</td>
                  <td class="p-2.5 text-center">
                    <span class="rounded-full px-2.5 py-0.5 text-[11px] font-bold ${t.pass ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}">${t.pass ? 'PASS' : 'FAIL'}</span>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Black Box Testing Checklist -->
      <div class="glass-card p-5 sm:p-6">
        <h3 class="text-sm font-bold text-slate-900 mb-3">2. Daftar Uji Fungsional (Black-Box Testing Checklist)</h3>
        <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
          ${state.blackBoxChecks.map((b, i) => `
            <div class="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div>
                <h4 class="text-xs font-bold text-slate-900">${b.title}</h4>
                <p class="mt-0.5 text-[11px] text-slate-500">${b.desc}</p>
              </div>
              <button onclick="toggleBlackBox(${i})" class="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${b.status === 'Pass' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${b.status}</button>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- SQL DDL & Export -->
      <div class="glass-card p-5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 class="text-sm font-bold text-slate-900">3. Skema Basis Data Relasional (SQL DDL)</h3>
            <p class="text-xs text-slate-500">Dilengkapi pernyataan <code>INSERT</code> dari data aktif saat ini.</p>
          </div>
          <div class="flex gap-2">
            <button onclick="copySQL()" class="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">Salin SQL</button>
            <button onclick="downloadSQL()" class="rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700">Unduh schema_spk_ahp.sql</button>
          </div>
        </div>
        <pre id="sql-preview" class="max-h-72 overflow-auto rounded-xl bg-slate-900 p-4 text-[11px] leading-relaxed text-emerald-300 font-mono-num">${sql.replace(/</g, '&lt;')}</pre>
      </div>
    </div>
  `;
}

function toggleBlackBox(idx) {
  state.blackBoxChecks[idx].status = state.blackBoxChecks[idx].status === 'Pass' ? 'Pending' : 'Pass';
  saveState();
  renderApp();
}

function copySQL() {
  const sql = generateSQLScript();
  const ta = document.createElement('textarea');
  ta.value = sql;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
  showToast('Skema SQL berhasil disalin ke clipboard.', 'success');
}

function downloadSQL() {
  const blob = new Blob([generateSQLScript()], { type: 'text/sql;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'schema_spk_ahp.sql';
  a.click();
  URL.revokeObjectURL(url);
  showToast('File schema_spk_ahp.sql berhasil diunduh.', 'success');
}

/* =========================================================================
   8. EXPORT CSV / JSON & IMPORT JSON
   ========================================================================= */
function exportCSV() {
  const model = computeFullModel(state.sensWeights);
  const headers = ['Peringkat', 'Kode', 'Nama', ...state.caseData.criteria.map((c) => c.code), 'Skor_Global', 'Persentase'];
  const rows = model.ranking.map((r) => [
    r.rank, r.code, `"${r.name}"`,
    ...r.contribUsed.map((v) => v.toFixed(6)),
    r.scoreUsed.toFixed(6),
    (r.scoreUsed * 100).toFixed(2) + '%',
  ]);
  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `hasil_ahp_${state.caseData.presetKey || 'spk'}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('File CSV hasil perankingan diunduh.', 'success');
}

function exportJSON() {
  const blob = new Blob([JSON.stringify(state.caseData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `backup_spk_ahp_${state.caseData.presetKey || 'custom'}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Backup JSON berhasil diunduh.', 'success');
}

function importJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed && Array.isArray(parsed.criteria) && Array.isArray(parsed.alternatives) && Array.isArray(parsed.critMatrix)) {
        state.caseData = parsed;
        state.sensWeights = null;
        state.activeAltCritIdx = 0;
        saveState();
        renderApp();
        showToast('Backup JSON berhasil diimpor!', 'success');
      } else {
        showToast('Struktur file JSON tidak valid.', 'error');
      }
    } catch (err) {
      showToast('Gagal membaca file JSON.', 'error');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

/* =========================================================================
   9. INISIALISASI
   ========================================================================= */
window.addEventListener('DOMContentLoaded', () => {
  loadState();
  renderApp();
});
