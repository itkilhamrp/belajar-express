const mahasiswaStore = require("../data/mahasiswa.store");

/**
 * Mengubah parameter ID menjadi bilangan bulat positif.
 * Mengembalikan null jika format ID tidak valid.
 */
function parsePositiveId(rawId) {
  if (!/^\d+$/.test(String(rawId))) {
    return null;
  }
  const parsed = Number.parseInt(rawId, 10);
  return parsed > 0 ? parsed : null;
}

/**
 * Memvalidasi body request untuk operasi POST (create) dan PUT (update).
 */
function validatePayload(body, { isUpdate = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Body request harus berupa objek JSON yang valid" };
  }

  const cleanData = {};

  if (body.nama !== undefined) {
    if (typeof body.nama !== "string" || body.nama.trim().length === 0) {
      return { error: "Field 'nama' harus berupa teks yang tidak kosong" };
    }
    cleanData.nama = body.nama.trim();
  } else if (!isUpdate) {
    return { error: "Field 'nama' wajib diisi" };
  }

  if (body.aktif !== undefined) {
    if (typeof body.aktif !== "boolean") {
      return { error: "Field 'aktif' harus berupa boolean (true atau false)" };
    }
    cleanData.aktif = body.aktif;
  }

  if (body.matkul !== undefined) {
    const isValidMatkul =
      Array.isArray(body.matkul) &&
      body.matkul.every((item) => typeof item === "string" && item.trim().length > 0);

    if (!isValidMatkul) {
      return { error: "Field 'matkul' harus berupa array berisi nama mata kuliah (string)" };
    }
    cleanData.matkul = body.matkul.map((item) => item.trim());
  }

  if (isUpdate && Object.keys(cleanData).length === 0) {
    return {
      error: "Minimal satu field valid ('nama', 'aktif', atau 'matkul') harus dikirim untuk pembaruan",
    };
  }

  return { data: cleanData };
}

// GET /mahasiswa — Mengambil semua data mahasiswa (200 OK)
function getAllMahasiswa(req, res) {
  const data = mahasiswaStore.getAll();
  return res.status(200).json({
    status: "sukses",
    jumlah: data.length,
    data,
  });
}

// GET /mahasiswa/:id — Mengambil satu data mahasiswa berdasarkan ID (200 OK / 400 / 404)
function getMahasiswaById(req, res) {
  const id = parsePositiveId(req.params.id);
  if (!id) {
    return res.status(400).json({
      status: "gagal",
      pesan: "ID mahasiswa harus berupa angka bulat positif",
    });
  }

  const mahasiswa = mahasiswaStore.getById(id);
  if (!mahasiswa) {
    return res.status(404).json({
      status: "gagal",
      pesan: `Mahasiswa dengan ID ${id} tidak ditemukan`,
    });
  }

  return res.status(200).json({
    status: "sukses",
    data: mahasiswa,
  });
}

// POST /mahasiswa — Menambahkan data mahasiswa baru (201 Created / 400)
function createMahasiswa(req, res) {
  const { data, error } = validatePayload(req.body, { isUpdate: false });
  if (error) {
    return res.status(400).json({
      status: "gagal",
      pesan: error,
    });
  }

  const created = mahasiswaStore.create(data);
  return res.status(201).json({
    status: "sukses",
    pesan: "Data mahasiswa berhasil ditambahkan",
    data: created,
  });
}

// PUT /mahasiswa/:id — Memperbarui data mahasiswa berdasarkan ID (200 OK / 400 / 404)
function updateMahasiswa(req, res) {
  const id = parsePositiveId(req.params.id);
  if (!id) {
    return res.status(400).json({
      status: "gagal",
      pesan: "ID mahasiswa harus berupa angka bulat positif",
    });
  }

  const existing = mahasiswaStore.getById(id);
  if (!existing) {
    return res.status(404).json({
      status: "gagal",
      pesan: `Mahasiswa dengan ID ${id} tidak ditemukan`,
    });
  }

  const { data, error } = validatePayload(req.body, { isUpdate: true });
  if (error) {
    return res.status(400).json({
      status: "gagal",
      pesan: error,
    });
  }

  const updated = mahasiswaStore.update(id, data);
  return res.status(200).json({
    status: "sukses",
    pesan: "Data mahasiswa berhasil diperbarui",
    data: updated,
  });
}

// DELETE /mahasiswa/:id — Menghapus data mahasiswa berdasarkan ID (200 OK / 400 / 404)
function deleteMahasiswa(req, res) {
  const id = parsePositiveId(req.params.id);
  if (!id) {
    return res.status(400).json({
      status: "gagal",
      pesan: "ID mahasiswa harus berupa angka bulat positif",
    });
  }

  const deleted = mahasiswaStore.remove(id);
  if (!deleted) {
    return res.status(404).json({
      status: "gagal",
      pesan: `Mahasiswa dengan ID ${id} tidak ditemukan`,
    });
  }

  return res.status(200).json({
    status: "sukses",
    pesan: "Data mahasiswa berhasil dihapus",
    data: deleted,
  });
}

module.exports = {
  getAllMahasiswa,
  getMahasiswaById,
  createMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
};
