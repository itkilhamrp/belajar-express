/**
 * Penyimpanan data mahasiswa sementara di memori (in-memory store).
 * Menggunakan counter auto-increment agar ID tetap unik meskipun ada data yang dihapus.
 */

const INITIAL_DATA = [
  {
    id: 1,
    nama: "Sari",
    aktif: true,
    matkul: ["Web", "Basis Data"],
  },
  {
    id: 2,
    nama: "Budi Santoso",
    aktif: true,
    matkul: ["Pemrograman Web", "Struktur Data", "Jaringan Komputer"],
  },
  {
    id: 3,
    nama: "Citra Lestari",
    aktif: true,
    matkul: ["Basis Data", "Rekayasa Perangkat Lunak"],
  },
  {
    id: 4,
    nama: "Dimas Pratama",
    aktif: false,
    matkul: ["Sistem Operasi", "Jaringan Komputer"],
  },
  {
    id: 5,
    nama: "Eka Putri",
    aktif: true,
    matkul: ["Pemrograman Web", "Kecerdasan Buatan", "Basis Data"],
  },
  {
    id: 6,
    nama: "Fajar Nugroho",
    aktif: true,
    matkul: ["Keamanan Siber", "Jaringan Komputer"],
  },
  {
    id: 7,
    nama: "Gita Maharani",
    aktif: true,
    matkul: ["Pemrograman Mobile", "Pemrograman Web"],
  },
  {
    id: 8,
    nama: "Hendra Wijaya",
    aktif: false,
    matkul: ["Struktur Data", "Algoritma"],
  },
  {
    id: 9,
    nama: "Indah Permata",
    aktif: true,
    matkul: ["Rekayasa Perangkat Lunak", "Basis Data", "Pemrograman Web"],
  },
  {
    id: 10,
    nama: "Joko Susilo",
    aktif: true,
    matkul: ["Sistem Operasi", "Keamanan Siber"],
  },
];

function cloneInitialData() {
  return INITIAL_DATA.map((item) => ({
    ...item,
    matkul: [...item.matkul],
  }));
}

let mahasiswaList = cloneInitialData();
let nextId = INITIAL_DATA.length + 1;

function getAll() {
  return mahasiswaList;
}

function getById(id) {
  return mahasiswaList.find((item) => item.id === id) || null;
}

function create({ nama, aktif = true, matkul = [] }) {
  const newMahasiswa = {
    id: nextId++,
    nama,
    aktif,
    matkul,
  };
  mahasiswaList.push(newMahasiswa);
  return newMahasiswa;
}

function update(id, changes) {
  const index = mahasiswaList.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const updatedMahasiswa = {
    ...mahasiswaList[index],
    ...changes,
    id, // ID tidak boleh berubah saat update
  };

  mahasiswaList[index] = updatedMahasiswa;
  return updatedMahasiswa;
}

function remove(id) {
  const index = mahasiswaList.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const [deletedMahasiswa] = mahasiswaList.splice(index, 1);
  return deletedMahasiswa;
}

function reset() {
  mahasiswaList = cloneInitialData();
  nextId = INITIAL_DATA.length + 1;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  reset,
};
