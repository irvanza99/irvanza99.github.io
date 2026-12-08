# irvanza99.github.io

Portal kumpulan aplikasi. Setiap aplikasi ada di repository sendiri dan tampil di sub-alamat, mis. /scanner-ljk/.

Menambah aplikasi ke portal: tambah satu baris di daftar APPS pada index.html.

- `kategori`: dipakai untuk tombol filter (mis. Madrasah, Belajar Anak).
- `baru: true`: aplikasi pertama yang bertanda ini tampil sebagai sorotan di atas.
- `sampul` (gambar) atau `warna` (dua warna gradasi): sampul kartu.
- `fitur`: label kecil di kartu.

- sw.js: penghapus service worker lama (jangan dihapus dulu).
- manifest.webmanifest: mengarahkan aplikasi lama yang terpasang dari alamat utama ke /scanner-ljk/.
