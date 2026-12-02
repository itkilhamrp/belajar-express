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
];

let mahasiswaList = INITIAL_DATA.map((item) => ({
  ...item,
  matkul: [...item.matkul],
}));

let nextId = 2;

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
  mahasiswaList = INITIAL_DATA.map((item) => ({
    ...item,
    matkul: [...item.matkul],
  }));
  nextId = 2;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  reset,
};
