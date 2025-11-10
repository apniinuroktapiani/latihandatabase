// menambah library firebase 
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js'

// menambah /mengimpor library firestore
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  updateDoc,
  query,
  orderBy
} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js'


// menambah konfigurasi 
const firebaseConfig = {
  apiKey: "AIzaSyAP0Wo9ThNlCuYf3p-QpXheQef35JpSxmw",
  authDomain: "insancemerlang-afa84.firebaseapp.com",
  projectId: "insancemerlang-afa84",
  storageBucket: "insancemerlang-afa84.firebasestorage.app",
  messagingSenderId: "1023394217783",
  appId: "1:1023394217783:web:2e5a5d0957d8ec35b5a4b2"
};


// inisialisasi firebase
const app = initializeApp(firebaseConfig);

// inisialisasi firestore 
const db = getFirestore(app)

// fungsi untuk menyimpan data ke firestore
export async function tambahData () {
  try {
    // menyimpan data
    const referensiDokumen = await addDoc(collection(db,'siswa'),{
      nama: 'Agus',
      kelas: 'XI RPL'
    }
    )
    // menampilkan pesan berhasil
    console.log ('Berhasil menambah data siswa')
  } catch (e) {
    // menampilkan pesan eorror
    console.log(error)
  }
}
// fungsi untuk mengambil dara siswa dari firestore
export async function daftarSiswa (){
  // referensi ke daftar dokumen siswa
const refDokumen = collection (db,'siswa')

// melakukan permintaan atau query ke referensi daftar dokumen 
const kueri = query(refDokumen, orderBy('nama'))

// menampung data cuplikan kueri
const cuplikanKueri = await getDocs(kueri)

// tampung hasil kueri
let hasilKueri = []

// loop culplikan kueri, simpan ke variabel hasil kueri
cuplikanKueri.forEach((dokumen) => {
  hasilKueri.push({
    id: dokumen.id,
    nama: dokumen.data().nama, 
    kelas: dokumen.data().kelas 
  })
})
// kembalikan nilai daftar sisqa ke pemanggil fungsi 
return hasilKueri
}

//fungsi untuk menghapus data siswa berdasarkan id data nya 
export async function hapusSiswa(id) {
    //hapus data siswa 
    await deleteDoc(doc(db, "siswa", id))
}

// fungsi untuk mengubah data siswa berdasarkan id data nya

export async function ubahSiswa(id, namapengganti, kelaspengganti) {
  //ubah data siswa
  await updateDoc(
      doc(db, "siswa", id), 
      {
        nama: namapengganti, 
        kelas: kelaspengganti
      }
  )
}