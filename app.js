// Data Mahasiswa
const mahasiswa = [
  { nama: "Andi", nilai: 85, jurusan: "Informatika" },
  { nama: "Budi", nilai: 70, jurusan: "Sistem Informasi" },
  { nama: "Citra", nilai: 90, jurusan: "Informatika" },
  { nama: "Dewi", nilai: 60, jurusan: "Teknik Elektro" }
];

// ES6 + Array Methods
const daftarNama = mahasiswa.map(({ nama }) => nama);
console.log("Daftar Mahasiswa:", daftarNama);

const mahasiswaLulus = mahasiswa
  .filter(({ nilai }) => nilai >= 75)
  .map(({ nama }) => nama);
console.log("Mahasiswa Lulus:", mahasiswaLulus);

const rataRata =
  mahasiswa.reduce((total, { nilai }) => total + nilai, 0) /
  mahasiswa.length;
console.log("Rata-rata Nilai:", rataRata);

// OOP
class Mahasiswa {
  constructor(nama, nilai, jurusan) {
    this.nama = nama;
    this.nilai = nilai;
    this.jurusan = jurusan;
  }

  getStatus = () => (this.nilai >= 75 ? "Lulus" : "Tidak Lulus");
}

class MahasiswaBeasiswa extends Mahasiswa {
  constructor(nama, nilai, jurusan) {
    super(nama, nilai, jurusan);
    this.beasiswa = true;
  }
}

const andi = new Mahasiswa("Andi", 85, "Informatika");
const budi = new Mahasiswa("Budi", 70, "Sistem Informasi");

console.log(`Status ${andi.nama}:`, andi.getStatus());
console.log(`Status ${budi.nama}:`, budi.getStatus());

// Asynchronous (Promise + Async/Await)
const ambilDataMahasiswa = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const sukses = true;
      if (sukses) {
        resolve(mahasiswa);
      } else {
        reject("Gagal mengambil data dari server");
      }
    }, 1000);
  });
};

// Versi Promise
ambilDataMahasiswa()
  .then((data) =>
    console.log("Data berhasil diambil dari server:", data)
  )
  .catch((err) => console.error(err));

// Versi Async/Await
const fetchData = async () => {
  try {
    const data = await ambilDataMahasiswa();
    console.log("Data berhasil diambil dari server:", data);
  } catch (error) {
    console.error(error);
  }
};

fetchData();

