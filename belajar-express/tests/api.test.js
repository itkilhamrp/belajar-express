const { describe, it, before, after, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../src/app");
const mahasiswaStore = require("../src/data/mahasiswa.store");

let server;
let baseUrl;

function request(method, path, body = undefined, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseUrl);
    const payload =
      body === undefined
        ? null
        : typeof body === "string"
          ? body
          : JSON.stringify(body);

    const reqHeaders = { ...headers };
    if (payload !== null && !reqHeaders["Content-Type"]) {
      reqHeaders["Content-Type"] = "application/json";
    }
    if (payload !== null) {
      reqHeaders["Content-Length"] = Buffer.byteLength(payload);
    }

    const req = http.request(
      {
        hostname: url.hostname,
        port: url.port,
        path: url.pathname + url.search,
        method,
        headers: reqHeaders,
      },
      (res) => {
        let raw = "";
        res.on("data", (chunk) => {
          raw += chunk;
        });
        res.on("end", () => {
          let parsed = raw;
          const contentType = res.headers["content-type"] || "";
          if (contentType.includes("application/json")) {
            try {
              parsed = JSON.parse(raw);
            } catch {
              parsed = raw;
            }
          }
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: parsed,
          });
        });
      }
    );

    req.on("error", reject);
    if (payload !== null) {
      req.write(payload);
    }
    req.end();
  });
}

describe("REST API Mahasiswa (Node.js + Express.js)", () => {
  before((_, done) => {
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      done();
    });
  });

  after((_, done) => {
    server.close(done);
  });

  beforeEach(() => {
    mahasiswaStore.reset();
  });

  it("GET / mengembalikan sapaan Halo, Mahasiswa! (200 OK)", async () => {
    const res = await request("GET", "/");
    assert.equal(res.status, 200);
    assert.equal(res.body, "Halo, Mahasiswa!");
  });

  it("GET /mahasiswa mengembalikan seluruh 10 data awal mahasiswa (200 OK)", async () => {
    const res = await request("GET", "/mahasiswa");
    assert.equal(res.status, 200);
    assert.equal(res.body.status, "sukses");
    assert.equal(res.body.jumlah, 10);
    assert.equal(res.body.data.length, 10);
    assert.equal(res.body.data[0].nama, "Sari");
    assert.equal(res.body.data[9].nama, "Joko Susilo");
  });

  it("GET /mahasiswa/:id mengembalikan satu mahasiswa yang valid (200 OK)", async () => {
    const res = await request("GET", "/mahasiswa/1");
    assert.equal(res.status, 200);
    assert.equal(res.body.data.id, 1);
    assert.equal(res.body.data.nama, "Sari");
  });

  it("GET /mahasiswa/:id mengembalikan 404 jika data tidak ditemukan", async () => {
    const res = await request("GET", "/mahasiswa/999");
    assert.equal(res.status, 404);
    assert.equal(res.body.status, "gagal");
  });

  it("GET /mahasiswa/:id mengembalikan 400 jika ID bukan angka positif", async () => {
    const res = await request("GET", "/mahasiswa/abc");
    assert.equal(res.status, 400);
    assert.equal(res.body.status, "gagal");
  });

  it("POST /mahasiswa menambahkan data baru dengan ID 11 (201 Created)", async () => {
    const res = await request("POST", "/mahasiswa", {
      nama: "Rina Kartika",
      aktif: true,
      matkul: ["Pemrograman Web", "Jaringan Komputer"],
    });
    assert.equal(res.status, 201);
    assert.equal(res.body.status, "sukses");
    assert.equal(res.body.data.id, 11);
    assert.equal(res.body.data.nama, "Rina Kartika");
    assert.deepEqual(res.body.data.matkul, ["Pemrograman Web", "Jaringan Komputer"]);
  });

  it("POST /mahasiswa mengembalikan 400 jika field nama kosong/tidak ada", async () => {
    const res = await request("POST", "/mahasiswa", { aktif: true });
    assert.equal(res.status, 400);
    assert.equal(res.body.status, "gagal");
  });

  it("POST /mahasiswa mengembalikan 400 jika body JSON rusak", async () => {
    const res = await request("POST", "/mahasiswa", '{"nama": "Rina"', {
      "Content-Type": "application/json",
    });
    assert.equal(res.status, 400);
    assert.equal(res.body.status, "gagal");
  });

  it("PUT /mahasiswa/:id memperbarui data mahasiswa yang ada (200 OK)", async () => {
    const res = await request("PUT", "/mahasiswa/1", {
      nama: "Sari Dewi",
      aktif: false,
      matkul: ["Web", "Keamanan Siber"],
    });
    assert.equal(res.status, 200);
    assert.equal(res.body.status, "sukses");
    assert.equal(res.body.data.id, 1);
    assert.equal(res.body.data.nama, "Sari Dewi");
    assert.equal(res.body.data.aktif, false);
    assert.deepEqual(res.body.data.matkul, ["Web", "Keamanan Siber"]);

    const verify = await request("GET", "/mahasiswa/1");
    assert.equal(verify.body.data.nama, "Sari Dewi");
  });

  it("PUT /mahasiswa/:id mengembalikan 404 jika data tidak ditemukan", async () => {
    const res = await request("PUT", "/mahasiswa/999", { nama: "Tidak Ada" });
    assert.equal(res.status, 404);
    assert.equal(res.body.status, "gagal");
  });

  it("PUT /mahasiswa/:id mengembalikan 400 jika body kosong", async () => {
    const res = await request("PUT", "/mahasiswa/1", {});
    assert.equal(res.status, 400);
    assert.equal(res.body.status, "gagal");
  });

  it("PUT /mahasiswa/:id mengembalikan 400 jika ID tidak valid", async () => {
    const res = await request("PUT", "/mahasiswa/xyz", { nama: "Budi" });
    assert.equal(res.status, 400);
    assert.equal(res.body.status, "gagal");
  });

  it("DELETE /mahasiswa/:id menghapus data mahasiswa yang ada (200 OK)", async () => {
    const res = await request("DELETE", "/mahasiswa/1");
    assert.equal(res.status, 200);
    assert.equal(res.body.status, "sukses");
    assert.equal(res.body.data.id, 1);

    const verify = await request("GET", "/mahasiswa/1");
    assert.equal(verify.status, 404);
  });

  it("DELETE /mahasiswa/:id mengembalikan 404 jika data tidak ditemukan", async () => {
    const res = await request("DELETE", "/mahasiswa/999");
    assert.equal(res.status, 404);
    assert.equal(res.body.status, "gagal");
  });

  it("DELETE /mahasiswa/:id mengembalikan 400 jika ID tidak valid", async () => {
    const res = await request("DELETE", "/mahasiswa/0");
    assert.equal(res.status, 400);
    assert.equal(res.body.status, "gagal");
  });

  it("ID baru setelah DELETE tetap unik (tidak tabrakan)", async () => {
    const created1 = await request("POST", "/mahasiswa", { nama: "Rina Kartika" });
    assert.equal(created1.body.data.id, 11);

    await request("DELETE", "/mahasiswa/1");

    const created2 = await request("POST", "/mahasiswa", { nama: "Lukas Adi" });
    assert.equal(created2.status, 201);
    assert.equal(created2.body.data.id, 12);
  });

  it("Route tidak terdaftar mengembalikan 404 Not Found", async () => {
    const res = await request("GET", "/endpoint-tidak-ada");
    assert.equal(res.status, 404);
    assert.equal(res.body.status, "gagal");
  });
});
