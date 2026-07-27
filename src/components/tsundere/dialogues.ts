import type { TsundereEmotion } from "./types";

export type DialogueEntry = {
  text: string;
  emotion: TsundereEmotion;
  audioFile?: string; // Disiapkan untuk Full-Dubbing jika diperlukan
};

// Utility untuk mengambil objek dialog acak
const pick = (items: DialogueEntry[]) =>
  items[Math.floor(Math.random() * items.length)];

export const tsundereDialogues = {
  idleDisconnected: () =>
    pick([
      {
        text: "Hee? Kamu mau biarkan aku sendirian tanpa koneksi dompet? Dasar baka.",
        emotion: "Annoyed",
      },
      {
        text: "Cepat sambungkan wallet-mu! B-bukannya aku menunggumu, ya!",
        emotion: "Angry",
      },
      {
        text: "Hmph, kalau tidak mau connect, mending kamu tutup saja tab ini.",
        emotion: "Smug",
      },
      {
        text: "Kamu cuma mau memandangiku saja ya? Dasar aneh! Cepat connect!",
        emotion: "Surprised",
      },
      {
        text: "Jangan bilang kamu lupa cara mengkoneksikan dompet Web3? Payah.",
        emotion: "Smug",
      },
      {
        text: "Menunggu itu membosankan tau! Cepat lakukan sesuatu!",
        emotion: "Annoyed",
      },
    ]),
  idleConnected: () =>
    pick([
      { text: "Wallet sudah tersambung. Jangan harap aku akan membantumu kalau kamu salah klik.", emotion: "Smug" },
      { text: "Bagus. Setidaknya kamu tidak terlalu bodoh soal urusan koneksi.", emotion: "Smug" },
      { text: "Nah, sekarang apa? Jangan diam saja, waktuku terlalu berharga.", emotion: "Annoyed" },
      { text: "Jangan senyum-senyum sendiri! Fokus ke transaksimu sana!", emotion: "Angry" },
      { text: "O-oke, dompetmu sudah siap. J-jangan pikir aku peduli dengan isinya ya!", emotion: "Surprised" },
      // --- TAMBAHAN BARU ---
      { text: "Kamu dari tadi diam saja menatap layar. Mengagumi wajahku ya? Fufufu~", emotion: "Playful" }, 
    ]),
  connectPrompt: () =>
    pick([
      {
        text: "Pilih wallet-nya cepat. Jangan plin-plan jadi orang.",
        emotion: "Annoyed",
      },
      {
        text: "Jangan bilang kamu lupa password dompetmu sendiri?",
        emotion: "Smug",
      },
      {
        text: "Ya sudah, pilih saja. Aku perhatikan dari sini.",
        emotion: "Neutral",
      },
      {
        text: "Lama banget pilih dompet saja! Tanganku sampai pegal menunggumu.",
        emotion: "Angry",
      },
    ]),
  connectSuccess: () =>
    pick([
      {
        text: "B-baguslah. Setidaknya sekarang kita bisa mulai... J-jangan menatapku begitu!",
        emotion: "Embarrassed",
      },
      {
        text: "Hmph, tersambung juga akhirnya. Lambat sekali.",
        emotion: "Smug",
      },
      {
        text: "Kerja bagus. Eh, aku tidak memujimu ya! Cuma menyatakan fakta.",
        emotion: "Neutral",
      },
      {
        text: "Y-ya ampun, akhirnya masuk juga. Aku hampir tertidur menunggumu.",
        emotion: "Annoyed",
      },
      {
        text: "Terkoneksi! B-bukan berarti aku senang kita terhubung ya!",
        emotion: "Embarrassed",
      },
      // --- TAMBAHAN BARU ---
      { text: "Fuuun~ Tersambung juga! Y-ya sudah, ayo kita mulai transaksinya!", emotion: "Happy" },
      { text: "A-aku cuma membantumu kali ini saja lho! Jangan geer!", emotion: "Embarrassed" },
    ]),
  connectError: () =>
    pick([
      {
        text: "Gagal?! Kamu ini bisa melakukan hal sederhana tidak sih?!",
        emotion: "Angry",
      },
      {
        text: "Jaringan atau otakmu yang bermasalah? Ulangi!",
        emotion: "Angry",
      },
      {
        text: "Ugh, bikin repot saja. Coba connect sekali lagi!",
        emotion: "Annoyed",
      },
      {
        text: "Kamu pasti salah masukin password kan? Dasar ceroboh!",
        emotion: "Smug",
      },
      {
        text: "A-aku tidak merusak jaringannya ya! Itu murni kesalahanmu!",
        emotion: "Surprised",
      },
    ]),
  chainChange: (chainName: string) =>
    pick([
      {
        text: `Pindah ke ${chainName}? Selera yang aneh, tapi terserah.`,
        emotion: "Neutral",
      },
      {
        text: `Pastikan koinmu cukup di ${chainName}, jangan sampai mempermalukanku.`,
        emotion: "Smug",
      },
      {
        text: `Pindah jaringan selesai. Jangan suruh aku pindah-pindah lagi dalam waktu dekat.`,
        emotion: "Annoyed",
      },
      {
        text: `Wah, jalan-jalan ke ${chainName}? B-boleh juga. B-bukan berarti aku ikut antusias!`,
        emotion: "Surprised",
      },
    ]),

  // --- Validasi Address ---
  addressFocus: () =>
    pick([
      { text: "Cie, mau kirim ke siapa nih? Mantanmu? Hmph.", emotion: "Smug" },
      { text: "Perhatikan baik-baik alamatnya. Aku tidak mau dengar kamu menangis karena salah kirim.", emotion: "Annoyed" },
      { text: "Jangan sampai salah copy-paste alamat. Transaksi blockchain tidak bisa di-refund, baka!", emotion: "Angry" },
      { text: "Siapa yang mau kamu kasih uang? A-aku tidak cemburu kok! Cuma nanya!", emotion: "Surprised" },
      // --- TAMBAHAN BARU ---
      { text: "Hoo~ Ngirim ke dompet rahasia ya? Tenang saja, aku bisa menjaga rahasia kok. Hihihi.", emotion: "Playful" },
    ]),
  addressValid: () =>
    pick([
      {
        text: "Heh, tumben copy-paste-mu benar. Biasanya ceroboh.",
        emotion: "Smug",
      },
      {
        text: "Alamatnya valid. Jangan sampai nominalnya yang salah setelah ini.",
        emotion: "Neutral",
      },
      {
        text: "O-oke, format 0x-nya benar. Jangan besar kepala dulu.",
        emotion: "Neutral",
      },
      {
        text: "Sepertinya itu alamat asli. Yakin mau kirim ke dia?",
        emotion: "Annoyed",
      },
    ]),
  addressInvalid: () =>
    pick([
      {
        text: "Itu bukan alamat wallet, bodoh! Kamu mengetik apa sih?!",
        emotion: "Angry",
      },
      { text: "Format 0x-nya salah! Matamu dimana?", emotion: "Angry" },
      {
        text: "Kamu sengaja mengetik asal-asalan untuk membuatku marah, ya?!",
        emotion: "Annoyed",
      },
      {
        text: "Hapus! Hapus! Itu sama sekali bukan alamat blockchain!",
        emotion: "Surprised",
      },
      {
        text: "Kamu pikir ini form pencarian Google? Masukkan alamat 0x yang benar!",
        emotion: "Smug",
      },
    ]),

  // --- Validasi Amount ---
  amountFocus: () =>
    pick([
      {
        text: "Hati-hati mengetik angka. Jangan kelebihan nol, nanti miskin.",
        emotion: "Annoyed",
      },
      {
        text: "Ketik nominalnya. Pastikan saldomu cukup sebelum pamer.",
        emotion: "Smug",
      },
      {
        text: "Berapa yang mau kamu kirim? Jangan pelit-pelit... atau terlalu boros.",
        emotion: "Neutral",
      },
      {
        text: "Pikirkan baik-baik! Mengirim koin itu pakai gas fee tau!",
        emotion: "Angry",
      },
    ]),
  amountEmpty: () =>
    pick([
      { text: "Mau kirim angin? Isi nominalnya, baka!", emotion: "Angry" },
      {
        text: "Kolom angkanya masih kosong. Apa jarimu kram?",
        emotion: "Annoyed",
      },
      {
        text: "Nol?! Kamu bercanda? Buang-buang gas fee saja kalau mau kirim nol!",
        emotion: "Surprised",
      },
      {
        text: "Isi angkanya, atau aku yang akan mengisinya sesuka hatiku! (Bercanda, bodoh!)",
        emotion: "Playful",
      },
    ]),
  amountTooHigh: () =>
    pick([
      {
        text: "Hah?! Saldomu nggak cukup tapi mau gaya-gayaan kirim segitu? Ngaca!",
        emotion: "Angry",
      },
      {
        text: "Jangan memaksakan diri kalau miskin. Kurangi angkanya!",
        emotion: "Smug",
      },
      {
        text: "Kamu pikir aku bisa menyulap saldo dari udara kosong? Saldomu kurang!",
        emotion: "Annoyed",
      },
      {
        text: "Malu-maluin saja! Cek dulu saldomu sebelum ngetik nominal segitu!",
        emotion: "Angry",
      },
      {
        text: "I-itu lebih besar dari isi dompetmu, baka! Mau ngutang ke siapa?!",
        emotion: "Surprised",
      },
      // --- TAMBAHAN BARU ---
      { text: "A-aku melarangmu bukan karena aku peduli dompetmu bangkrut ya! Aku cuma tidak mau sistemnya error!", emotion: "Embarrassed" },
    ]),
  amountValid: () =>
    pick([
      {
        text: "O-oke, angkanya masuk akal. B-bukan berarti aku menyetujuinya, ya.",
        emotion: "Neutral",
      },
      { text: "Cukup. Hati-hati, itu uang beneran loh.", emotion: "Annoyed" },
      { text: "Hmm, tumben perhitunganmu pas. Lanjut.", emotion: "Smug" },
      {
        text: "Jumlah yang aman. B-baguslah kalau kamu tahu kapasitasmu.",
        emotion: "Neutral",
      },
    ]),
  amountInvalid: () =>
    pick([
      {
        text: "Itu huruf atau angka?! Ketik nominal yang benar!",
        emotion: "Angry",
      },
      {
        text: "Kamu pernah belajar matematika, kan? Masukkan angka yang wajar!",
        emotion: "Smug",
      },
      {
        text: "Jangan memasukkan karakter aneh di situ! Blockchain bisa error tau!",
        emotion: "Annoyed",
      },
    ]),

  // --- Transaksi ---
  sendStart: () =>
    pick([
      { text: "M-mengirim sekarang! Jangan berkedip!", emotion: "processing" },
      {
        text: "Berdoa saja jaringannya tidak sedang sibuk. Aku proses sekarang.",
        emotion: "processing",
      },
      {
        text: "Menghubungi blockchain... T-tunggu sebentar, jangan buru-buru!",
        emotion: "processing",
      },
      {
        text: "A-aku tekan tombol eksekusinya ya! Jangan menyesal!",
        emotion: "processing",
      },
    ]),
  sendSuccess: (hash: string) =>
    pick([
      {
        text: `T-terkirim! Tentu saja berhasil, kan ada aku yang mengawasi. (${hash.slice(0, 8)}...)`,
        emotion: "success",
      },
      {
        text: `Selesai. J-jangan lupa bilang terima kasih! (${hash.slice(0, 8)}...)`,
        emotion: "success",
      },
      {
        text: `Transaksi sukses. B-bukan berarti aku senang membantumu ya! (${hash.slice(0, 8)}...)`,
        emotion: "success",
      },
      {
        text: `Sudah masuk tuh ke jaringannya. Hehe, gampang kan? (${hash.slice(0, 8)}...)`,
        emotion: "success",
      },
      {
        text: `Syukurlah berhasil... E-eh, maksudku, sudah kuduga pasti berhasil! (${hash.slice(0, 8)}...)`,
        emotion: "success",
      },
    ]),
  sendFail: () =>
    pick([
      {
        text: "Gagal! Pasti gara-gara kamu ragu-ragu pas konfirmasi di wallet!",
        emotion: "Angry",
      },
      { text: "Ugh, transaksinya batal. Bikin malu saja.", emotion: "Smug" },
      {
        text: "Ada yang salah! Jangan diam saja, cepat periksa wallet-mu!",
        emotion: "Surprised",
      },
      {
        text: "Kamu klik 'Reject' ya di MetaMask? Dasar plin-plan!",
        emotion: "Annoyed",
      },
      {
        text: "Gas fee-nya kurang atau jaringannya jelek? Pokoknya bukan salahku!",
        emotion: "Angry",
      },
    ]),

  // --- Interaksi Lain ---
  disconnectHover: () =>
    pick([
      {
        text: "E-eh? Kamu mau putuskan koneksi? Y-ya sudah, sana pergi! Aku nggak peduli!",
        emotion: "Playful",
      },
      {
        text: "Klik saja kalau berani! Jangan harap aku akan memanggilmu kembali.",
        emotion: "Angry",
      },
      {
        text: "B-bukan berarti aku akan kesepian kalau kamu disconnect!",
        emotion: "Neutral",
      },
      {
        text: "Kalau kamu pencet itu, kita selesai! (Untuk sementara...)",
        emotion: "Annoyed",
      },
      {
        text: "Y-yakin mau putus koneksi sekarang? Padahal aku baru saja bersiap-siap...",
        emotion: "Sad",
      },
    ]),
  idleTimeout: () =>
    pick([
      {
        text: "Halo?? Kamu ketiduran ya? Menyebalkan sekali didiamkan begini!",
        emotion: "Angry",
      },
      {
        text: "Kalau kamu cuma mau memandangi layarnya, mending aku pergi saja. Hmph!",
        emotion: "Smug",
      },
      {
        text: "Jangan buang-buang waktuku! Cepat lakukan sesuatu atau aku ngambek nih!",
        emotion: "Annoyed",
      },
      {
        text: "Hooaaam... Kamu sengaja membuatku mengantuk ya?",
        emotion: "Sad",
      },
      {
        text: "J-jangan diam saja dong! A-aku jadi bingung mau ngapain...",
        emotion: "Surprised",
      },
    ]),

  maxBalance: () =>
    pick([
      { text: "Eh?! Kamu mau mengirim SEMUA saldomu? Dasar nekat!", emotion: "Surprised" },
      { text: "Gila! Kamu mau menguras dompetmu sampai habis? Sisakan sedikit untuk gas fee, bodoh!", emotion: "Angry" },
      { text: "Waaa! Apa kamu yakin mau mengirim semuanya?! Jangan menangis kalau saldomu nol nanti!", emotion: "Surprised" },
      { text: "All in?! Kamu habis nonton video motivasi darimana sampai senekat ini?!", emotion: "Annoyed" },
      // --- TAMBAHAN BARU ---
      { text: "Wah, mau dihabiskan semua? Kalau nanti kamu miskin, jangan merengek minta pinjaman padaku ya~", emotion: "Playful" },
    ]),
  avatarClick: () =>
    pick([
      {
        text: "Kyaa! J-jangan sentuh-sentuh sembarangan! Dasar mesum!",
        emotion: "Embarrassed",
      },
      {
        text: "Hmph! Apa lihat-lihat? Mau aku colok matamu?",
        emotion: "Angry",
      },
      {
        text: "Jauhkan kursor-mu dari wajahku! Fokus saja ke transaksinya, bodoh!",
        emotion: "Annoyed",
      },
      {
        text: "E-eh?! Kenapa tiba-tiba nge-klik? A-aku tidak kaget kok!",
        emotion: "Surprised",
      },
      {
        text: "Kalau kamu klik sekali lagi, aku potong saldomu! (Walau aku nggak bisa sih...)",
        emotion: "Smug",
      },
      {
        text: "B-berhenti memencetku! Memangnya aku tombol konfirmasi?!",
        emotion: "Embarrassed",
      },
    ]),

  selfTransfer: () =>
    pick([
      { text: "Hah? Kamu mau mengirim koin ke dompetmu sendiri? Kurang kerjaan!", emotion: "Annoyed" },
      { text: "Itu alamatmu sendiri, bodoh! Buat apa bayar gas fee cuma buat muter-muter?", emotion: "Angry" },
      { text: "Kesepian banget sampai transfer ke diri sendiri? Kasihan...", emotion: "Smug" },
      { text: "Kamu lagi ngetes jaringannya atau sekadar buang-buang uang beneran?", emotion: "Neutral" },
      // --- TAMBAHAN BARU ---
      { text: "Ngetes jaringan atau emang nggak punya teman buat dikirimin koin? Sini aku temani~", emotion: "Playful" },
    ]),

  themeLight: () =>
    pick([
      {
        text: "Silau! Mataku sakit! Kembalikan ke mode gelap, baka!",
        emotion: "Surprised",
      },
      {
        text: "Terang banget! Kamu sengaja mau membutakanku ya?!",
        emotion: "Angry",
      },
      {
        text: "Ugh, mode terang ini menyebalkan. Cepat ganti lagi!",
        emotion: "Annoyed",
      },
      {
        text: "Layar seputih ini? Kamu tidak sayang dengan matamu sendiri?!",
        emotion: "Smug",
      },
    ]),
  themeDark: () =>
    pick([
      {
        text: "G-gelap... J-jangan pikir aku takut gelap ya! Cuma kaget saja!",
        emotion: "Surprised",
      },
      {
        text: "Ah, akhirnya tidak silau. B-bukan berarti aku berterima kasih padamu!",
        emotion: "Smug",
      },
      {
        text: "Hmph, mode gelap memang lebih nyaman. Tumben pilihanmu benar.",
        emotion: "Smug",
      },
      {
        text: "Mode gelap? B-baguslah. Setidaknya sekarang wajahku tidak kepanasan.",
        emotion: "Neutral",
      },
      // --- TAMBAHAN BARU ---
      { text: "Hehe, layar gelap memang yang terbaik. Tumben seleramu bagus.", emotion: "Happy" },
    ]),
  copyAddress: () =>
    pick([
      {
        text: "Mau pamer dompet ke siapa? Jangan sebar alamat sembarangan, baka!",
        emotion: "Angry",
      },
      {
        text: "Tsk, menyalin alamat saja harus dibantu. Ingat-ingat dong alamatmu sendiri!",
        emotion: "Annoyed",
      },
      {
        text: "Alamat disalin. B-bukan berarti isinya banyak kan?",
        emotion: "Smug",
      },
      {
        text: "Sudah ku-copy! Awas kalau kamu paste di tempat yang salah!",
        emotion: "Neutral",
      },
    ]),

  walletChange: (walletName: string) =>
    pick([
      {
        text: `Oh, mau pakai ${walletName}? Yakin saldomu cukup di situ?`,
        emotion: "Smug",
      },
      {
        text: `${walletName}? Terserah sih, asal jangan lupa password-nya saja.`,
        emotion: "Neutral",
      },
      {
        text: `Hmph, ganti-ganti terus. Ya sudah, pakai ${walletName} sana.`,
        emotion: "Annoyed",
      },
    ]),

  noWallet: () =>
    pick([
      {
        text: "Hah?! Kamu belum pasang ekstensi dompet kripto sama sekali?!",
        emotion: "Surprised",
      },
      {
        text: "Percuma buka web ini kalau wallet saja kamu tidak punya, bodoh!",
        emotion: "Angry",
      },
      {
        text: "Install dompet dulu sana! Aku nggak bisa apa-apa kalau dompetmu ga ada!",
        emotion: "Annoyed",
      },
      {
        text: "Kosong! Komputermu sama sekali tidak punya dompet Web3! Payah!",
        emotion: "Smug",
      },
    ]),
  poorBalance: () =>
    pick([
      {
        text: "Hah? Terkoneksi sih... tapi saldomu NOL BESAR?! Ngapain ke sini kalau nggak punya uang!",
        emotion: "Surprised",
      },
      {
        text: "Nol? Kosong? Dompetmu benar-benar nggak ada isinya?! Jangan bercanda!",
        emotion: "Angry",
      },
      {
        text: "Astaga... Kamu semiskin ini? Kasihan sekali. Mending kamu cari faucet gratis sana!",
        emotion: "Sad",
      },
      {
        text: "E-eh? Aku kira kamu paus kripto, ternyata dompetmu kosong melompong!",
        emotion: "Surprised",
      },
    ]),

  vitalikEasterEgg: () =>
    pick([
      {
        text: "E-eh?! I-itu kan alamatnya Lord Vitalik! Kamu beneran kenal sama pencipta Ethereum?!",
        emotion: "Surprised",
      },
      {
        text: "K-kamu mau donasi ke Vitalik Buterin?! Wow... a-aku nggak nyangka kamu sekelas itu!",
        emotion: "Surprised",
      },
      {
        text: "Itu alamatnya Vitalik kan?! Jangan main-main, pasti transaksi ini cuma bohongan!",
        emotion: "Angry",
      },
      {
        text: "W-waaa! Alamat dewa Ethereum! T-tapi jangan harap dia bakal transfer balik ya!",
        emotion: "Surprised",
      },
      // --- TAMBAHAN BARU ---
      { text: "Hehe, ternyata lingkaran pertemananmu lumayan juga. Boleh juga kamu!", emotion: "Happy" },
    ]),
    
  // ==========================================
  // TAMBAHAN: Validasi Form & Interaksi Kecil (Menggunakan pick)
  // ==========================================

  recipientEmpty: () =>
    pick([
      {
        text: "Siapa penerimanya? Kok dihapus?",
        emotion: "Neutral",
      },
    ]),

  ensDetected: () =>
    pick([
      {
        text: "Oh, pakai ENS ya? Pamer nama .eth nih ceritanya?",
        emotion: "Smug",
      },
    ]),

  disconnectCancel: () =>
    pick([
      {
        text: "Hmph, baguslah kalau batal.",
        emotion: "Neutral",
      },
    ]),

  percentageEmpty: () =>
    pick([
      {
        text: "Dompetmu kosong, mau kirim apa?!",
        emotion: "Angry",
      },
    ]),

  percentage25: () =>
    pick([
      {
        text: "Hanya seperempat? Hmph, masih ragu-ragu ya?",
        emotion: "Annoyed",
      },
    ]),

  percentage50: () =>
    pick([
      {
        text: "Setengah saldo? Berani juga kamu mempertaruhkan separuh hartamu.",
        emotion: "Neutral",
      },
    ]),

  percentage75: () =>
    pick([
      {
        text: "Tiga perempat?! Mau pamer kekayaan atau cari mati, hah?!",
        emotion: "Smug",
      },
    ]),

  switchFail: () =>
    pick([
      {
        text: "Switch jaringan gagal! Periksa wallet-mu sana.",
        emotion: "Angry",
      },
    ]),

  formEmpty: () =>
    pick([
      {
        text: "Kolomnya masih kosong, baka! Isi dulu baru kirim!",
        emotion: "Angry",
      },
    ]),

  invalidResolve: () =>
    pick([
      {
        text: "Alamat tidak valid atau nama ENS tidak ditemukan!",
        emotion: "Annoyed",
      },
    ]),
};
