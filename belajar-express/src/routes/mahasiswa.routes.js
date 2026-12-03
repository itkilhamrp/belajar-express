const express = require("express");
const {
  getAllMahasiswa,
  getMahasiswaById,
  createMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
} = require("../controllers/mahasiswa.controller");

const router = express.Router();

router.get("/", getAllMahasiswa);
router.get("/:id", getMahasiswaById);
router.post("/", createMahasiswa);
router.put("/:id", updateMahasiswa);
router.delete("/:id", deleteMahasiswa);

module.exports = router;
