import type { TsundereEmotion } from "./types"

// Utility untuk mengambil kalimat acak
const pick = (items: string[]) => items[Math.floor(Math.random() * items.length)]

export const tsundereDialogues = {
  idleDisconnected: () =>
    pick([
      "Hee? Kamu mau biarkan aku sendirian tanpa koneksi dompet? Dasar baka.",
      "Cepat sambungkan wallet-mu! B-bukannya aku menunggumu, ya!",
      "Hmph, kalau tidak mau connect, mending kamu tutup saja tab ini.",
      "Kamu cuma mau memandangiku saja ya? Dasar aneh! Cepat connect!",
      "Jangan bilang kamu lupa cara mengkoneksikan dompet Web3? Payah.",
      "Menunggu itu membosankan tau! Cepat lakukan sesuatu!",
    ]),
  idleConnected: () =>
    pick([
      "Wallet sudah tersambung. Jangan harap aku akan membantumu kalau kamu salah klik.",
      "Bagus. Setidaknya kamu tidak terlalu bodoh soal urusan koneksi.",
      "Nah, sekarang apa? Jangan diam saja, waktuku terlalu berharga.",
      "Jangan senyum-senyum sendiri! Fokus ke transaksimu sana!",
      "O-oke, dompetmu sudah siap. J-jangan pikir aku peduli dengan isinya ya!",
    ]),
  connectPrompt: () =>
    pick([
      "Pilih wallet-nya cepat. Jangan plin-plan jadi orang.",
      "Jangan bilang kamu lupa password dompetmu sendiri?",
      "Ya sudah, pilih saja. Aku perhatikan dari sini.",
      "Lama banget pilih dompet saja! Tanganku sampai pegal menunggumu.",
    ]),
  connectSuccess: () =>
    pick([
      "B-baguslah. Setidaknya sekarang kita bisa mulai... J-jangan menatapku begitu!",
      "Hmph, tersambung juga akhirnya. Lambat sekali.",
      "Kerja bagus. Eh, aku tidak memujimu ya! Cuma menyatakan fakta.",
      "Y-ya ampun, akhirnya masuk juga. Aku hampir tertidur menunggumu.",
      "Terkoneksi! B-bukan berarti aku senang kita terhubung ya!",
    ]),
  connectError: () =>
    pick([
      "Gagal?! Kamu ini bisa melakukan hal sederhana tidak sih?!",
      "Jaringan atau otakmu yang bermasalah? Ulangi!",
      "Ugh, bikin repot saja. Coba connect sekali lagi!",
      "Kamu pasti salah masukin password kan? Dasar ceroboh!",
      "A-aku tidak merusak jaringannya ya! Itu murni kesalahanmu!",
    ]),
  chainChange: (chainName: string) =>
    pick([
      `Pindah ke ${chainName}? Selera yang aneh, tapi terserah.`,
      `Pastikan koinmu cukup di ${chainName}, jangan sampai mempermalukanku.`,
      `Pindah jaringan selesai. Jangan suruh aku pindah-pindah lagi dalam waktu dekat.`,
      `Wah, jalan-jalan ke ${chainName}? B-boleh juga. B-bukan berarti aku ikut antusias!`,
    ]),
    
  // --- Validasi Address ---
  addressFocus: () =>
    pick([
      "Cie, mau kirim ke siapa nih? Mantanmu? Hmph.",
      "Perhatikan baik-baik alamatnya. Aku tidak mau dengar kamu menangis karena salah kirim.",
      "Jangan sampai salah copy-paste alamat. Transaksi blockchain tidak bisa di-refund, baka!",
      "Siapa yang mau kamu kasih uang? A-aku tidak cemburu kok! Cuma nanya!",
    ]),
  addressValid: () =>
    pick([
      "Heh, tumben copy-paste-mu benar. Biasanya ceroboh.",
      "Alamatnya valid. Jangan sampai nominalnya yang salah setelah ini.",
      "O-oke, format 0x-nya benar. Jangan besar kepala dulu.",
      "Sepertinya itu alamat asli. Yakin mau kirim ke dia?",
    ]),
  addressInvalid: () =>
    pick([
      "Itu bukan alamat wallet, bodoh! Kamu mengetik apa sih?!",
      "Format 0x-nya salah! Matamu dimana?",
      "Kamu sengaja mengetik asal-asalan untuk membuatku marah, ya?!",
      "Hapus! Hapus! Itu sama sekali bukan alamat blockchain!",
      "Kamu pikir ini form pencarian Google? Masukkan alamat 0x yang benar!",
    ]),

  // --- Validasi Amount ---
  amountFocus: () =>
    pick([
      "Hati-hati mengetik angka. Jangan kelebihan nol, nanti miskin.",
      "Ketik nominalnya. Pastikan saldomu cukup sebelum pamer.",
      "Berapa yang mau kamu kirim? Jangan pelit-pelit... atau terlalu boros.",
      "Pikirkan baik-baik! Mengirim koin itu pakai gas fee tau!",
    ]),
  amountEmpty: () =>
    pick([
      "Mau kirim angin? Isi nominalnya, baka!",
      "Kolom angkanya masih kosong. Apa jarimu kram?",
      "Nol?! Kamu bercanda? Buang-buang gas fee saja kalau mau kirim nol!",
      "Isi angkanya, atau aku yang akan mengisinya sesuka hatiku! (Bercanda, bodoh!)",
    ]),
  amountTooHigh: () =>
    pick([
      "Hah?! Saldomu nggak cukup tapi mau gaya-gayaan kirim segitu? Ngaca!",
      "Jangan memaksakan diri kalau miskin. Kurangi angkanya!",
      "Kamu pikir aku bisa menyulap saldo dari udara kosong? Saldomu kurang!",
      "Malu-maluin saja! Cek dulu saldomu sebelum ngetik nominal segitu!",
      "I-itu lebih besar dari isi dompetmu, baka! Mau ngutang ke siapa?!",
    ]),
  amountValid: () =>
    pick([
      "O-oke, angkanya masuk akal. B-bukan berarti aku menyetujuinya, ya.",
      "Cukup. Hati-hati, itu uang beneran loh.",
      "Hmm, tumben perhitunganmu pas. Lanjut.",
      "Jumlah yang aman. B-baguslah kalau kamu tahu kapasitasmu.",
    ]),
  amountInvalid: () =>
    pick([
      "Itu huruf atau angka?! Ketik nominal yang benar!",
      "Kamu pernah belajar matematika, kan? Masukkan angka yang wajar!",
      "Jangan memasukkan karakter aneh di situ! Blockchain bisa error tau!",
    ]),

  // --- Transaksi ---
  sendStart: () =>
    pick([
      "M-mengirim sekarang! Jangan berkedip!",
      "Berdoa saja jaringannya tidak sedang sibuk. Aku proses sekarang.",
      "Menghubungi blockchain... T-tunggu sebentar, jangan buru-buru!",
      "A-aku tekan tombol eksekusinya ya! Jangan menyesal!",
    ]),
  sendSuccess: (hash: string) =>
    pick([
      `T-terkirim! Tentu saja berhasil, kan ada aku yang mengawasi. (${hash.slice(0, 8)}...)`,
      `Selesai. J-jangan lupa bilang terima kasih! (${hash.slice(0, 8)}...)`,
      `Transaksi sukses. B-bukan berarti aku senang membantumu ya! (${hash.slice(0, 8)}...)`,
      `Sudah masuk tuh ke jaringannya. Hehe, gampang kan? (${hash.slice(0, 8)}...)`,
      `Syukurlah berhasil... E-eh, maksudku, sudah kuduga pasti berhasil! (${hash.slice(0, 8)}...)`,
    ]),
  sendFail: () =>
    pick([
      "Gagal! Pasti gara-gara kamu ragu-ragu pas konfirmasi di wallet!",
      "Ugh, transaksinya batal. Bikin malu saja.",
      "Ada yang salah! Jangan diam saja, cepat periksa wallet-mu!",
      "Kamu klik 'Reject' ya di MetaMask? Dasar plin-plan!",
      "Gas fee-nya kurang atau jaringannya jelek? Pokoknya bukan salahku!",
    ]),

  // --- Interaksi Lain ---
  disconnectHover: () =>
    pick([
      "E-eh? Kamu mau putuskan koneksi? Y-ya sudah, sana pergi! Aku nggak peduli!",
      "Klik saja kalau berani! Jangan harap aku akan memanggilmu kembali.",
      "B-bukan berarti aku akan kesepian kalau kamu disconnect!",
      "Kalau kamu pencet itu, kita selesai! (Untuk sementara...)",
      "Y-yakin mau putus koneksi sekarang? Padahal aku baru saja bersiap-siap...",
    ]),
  idleTimeout: () =>
    pick([
      "Halo?? Kamu ketiduran ya? Menyebalkan sekali didiamkan begini!",
      "Kalau kamu cuma mau memandangi layarnya, mending aku pergi saja. Hmph!",
      "Jangan buang-buang waktuku! Cepat lakukan sesuatu atau aku ngambek nih!",
      "Hooaaam... Kamu sengaja membuatku mengantuk ya?",
      "J-jangan diam saja dong! A-aku jadi bingung mau ngapain...",
    ]),

  // --- Fitur Baru: Klik Max Balance ---
  maxBalance: () =>
    pick([
      "Eh?! Kamu mau mengirim SEMUA saldomu? Dasar nekat!",
      "Gila! Kamu mau menguras dompetmu sampai habis? Sisakan sedikit untuk gas fee, bodoh!",
      "Waaa! Apa kamu yakin mau mengirim semuanya?! Jangan menangis kalau saldomu nol nanti!",
      "All in?! Kamu habis nonton video motivasi darimana sampai senekat ini?!",
    ]),
  avatarClick: () =>
    pick([
      "Kyaa! J-jangan sentuh-sentuh sembarangan! Dasar mesum!",
      "Hmph! Apa lihat-lihat? Mau aku colok matamu?",
      "Jauhkan kursor-mu dari wajahku! Fokus saja ke transaksinya, bodoh!",
      "E-eh?! Kenapa tiba-tiba nge-klik? A-aku tidak kaget kok!",
      "Kalau kamu klik sekali lagi, aku potong saldomu! (Walau aku nggak bisa sih...)",
      "B-berhenti memencetku! Memangnya aku tombol konfirmasi?!",
    ]),
  
  // --- Fitur Baru: Kirim ke Diri Sendiri ---
  selfTransfer: () =>
    pick([
      "Hah? Kamu mau mengirim koin ke dompetmu sendiri? Kurang kerjaan!",
      "Itu alamatmu sendiri, bodoh! Buat apa bayar gas fee cuma buat muter-muter?",
      "Kesepian banget sampai transfer ke diri sendiri? Kasihan...",
      "Kamu lagi ngetes jaringannya atau sekadar buang-buang uang beneran?",
    ]),

  // --- Fitur Baru: Reaksi Ganti Tema ---
  themeLight: () =>
    pick([
      "Silau! Mataku sakit! Kembalikan ke mode gelap, baka!",
      "Terang banget! Kamu sengaja mau membutakanku ya?!",
      "Ugh, mode terang ini menyebalkan. Cepat ganti lagi!",
      "Layar seputih ini? Kamu tidak sayang dengan matamu sendiri?!",
    ]),
  themeDark: () =>
    pick([
      "G-gelap... J-jangan pikir aku takut gelap ya! Cuma kaget saja!",
      "Ah, akhirnya tidak silau. B-bukan berarti aku berterima kasih padamu!",
      "Hmph, mode gelap memang lebih nyaman. Tumben pilihanmu benar.",
      "Mode gelap? B-baguslah. Setidaknya sekarang wajahku tidak kepanasan.",
    ]),
  copyAddress: () =>
    pick([
      "Mau pamer dompet ke siapa? Jangan sebar alamat sembarangan, baka!",
      "Tsk, menyalin alamat saja harus dibantu. Ingat-ingat dong alamatmu sendiri!",
      "Alamat disalin. B-bukan berarti isinya banyak kan?",
      "Sudah ku-copy! Awas kalau kamu paste di tempat yang salah!",
    ]),
  
  // --- Fitur Baru: Ganti Pilihan Wallet ---
  walletChange: (walletName: string) =>
    pick([
      `Oh, mau pakai ${walletName}? Yakin saldomu cukup di situ?`,
      `${walletName}? Terserah sih, asal jangan lupa password-nya saja.`,
      `Hmph, ganti-ganti terus. Ya sudah, pakai ${walletName} sana.`,
    ]),

  // --- Fitur Baru: Tidak Ada Wallet ---
  noWallet: () =>
    pick([
      "Hah?! Kamu belum pasang ekstensi dompet kripto sama sekali?!",
      "Percuma buka web ini kalau wallet saja kamu tidak punya, bodoh!",
      "Install dompet dulu sana! Aku nggak bisa apa-apa kalau dompetmu ga ada!",
      "Kosong! Komputermu sama sekali tidak punya dompet Web3! Payah!",
    ]),
  // --- Fitur Baru: Saldo Kosong (0 ETH) ---
  poorBalance: () =>
    pick([
      "Hah? Terkoneksi sih... tapi saldomu NOL BESAR?! Ngapain ke sini kalau nggak punya uang!",
      "Nol? Kosong? Dompetmu benar-benar nggak ada isinya?! Jangan bercanda!",
      "Astaga... Kamu semiskin ini? Kasihan sekali. Mending kamu cari faucet gratis sana!",
      "E-eh? Aku kira kamu paus kripto, ternyata dompetmu kosong melompong!",
    ]),

  // --- Fitur Baru: Easter Egg Vitalik Buterin ---
  vitalikEasterEgg: () =>
    pick([
      "E-eh?! I-itu kan alamatnya Lord Vitalik! Kamu beneran kenal sama pencipta Ethereum?!",
      "K-kamu mau donasi ke Vitalik Buterin?! Wow... a-aku nggak nyangka kamu sekelas itu!",
      "Itu alamatnya Vitalik kan?! Jangan main-main, pasti transaksi ini cuma bohongan!",
      "W-waaa! Alamat dewa Ethereum! T-tapi jangan harap dia bakal transfer balik ya!",
    ]),
}