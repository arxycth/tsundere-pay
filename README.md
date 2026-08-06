<div align="center">

  <img src="/public/assets/Char_Emotion_Smug_00205.png" alt="TsunderePay Logo" width="200"/>

  # TsunderePay

  **Web3 Wallet Assistant dengan interaksi karakter yang dinamis.**  
  Mengubah pengalaman transaksi cryptocurrency yang kaku menjadi lebih hidup, responsif, dan penuh gengsi.

  <p>
    <a href="https://tsunderepay.arxy.my.id"><strong>Lihat Live Demo »</strong></a>
    <br /><br />
    <a href="https://github.com/dimasadiluhur/tsundere-pay/issues">Laporkan Bug</a>
    ·
    <a href="https://github.com/dimasadiluhur/tsundere-pay/issues">Minta Fitur</a>
  </p>

  <p>
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
    <a href="https://wagmi.sh/"><img src="https://img.shields.io/badge/Web3-Wagmi-blue?style=for-the-badge" alt="Wagmi Web3" /></a>
    <a href="https://choosealicense.com/licenses/mit/"><img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License" /></a>
  </p>

</div>

---

> *"B-bukan berarti aku merapikan dokumentasi repositori ini untukmu, baka! Aku cuma tidak suka melihat kode yang berantakan!"*

## Tentang Proyek

TsunderePay dibangun untuk membuktikan bahwa antarmuka Web3 dan desentralisasi tidak harus terasa dingin dan mengintimidasi. Dengan mengintegrasikan status jaringan blockchain secara *real-time* ke dalam *state management* karakter, aplikasi ini memberikan *feedback* visual dan teks yang instan terhadap setiap tindakan pengguna.

<div align="center">
  <img src="/public/demo.gif" alt="TsunderePay Demo" width="100%"/>
</div>

## Fitur Utama

- **Seamless Web3 Connection:** Terhubung secara stabil dengan ekosistem dompet kripto global melalui integrasi Wagmi dan Viem.
- **State-Driven Character Reactions:** Asisten merespons secara otomatis berdasarkan *state* transaksi (sukses terhubung, input alamat tidak valid, saldo tidak mencukupi, transaksi tertunda).
- **Smart Transaction UI:** Dilengkapi estimasi gas fee otomatis dan fitur kalkulasi persentase saldo (25%, 50%, 75%, Max).
- **Responsive & Accessible:** Antarmuka bersih dengan dukungan penuh untuk mode *Light* dan *Dark*, direkayasa menggunakan Tailwind CSS dan komponen Shadcn UI.
- **Contextual Easter Eggs:** Logika khusus untuk mengenali alamat ENS tertentu atau memberikan reaksi saat mencoba mengirim aset ke dompet sendiri.

## Tech Stack

- **Core:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS, Shadcn UI, Lucide Icons
- **Web3:** Wagmi, Viem (EVM Blockchain Interaction)
- **Deployment:** Vercel

---

> *"Jangan cuma di-clone lalu didiamkan di laptopmu! Cepat install dependensinya dan jalankan! A-aku bukannya tidak sabar menunggumu mengetesnya, ya!"*

## Instalasi Lokal

Untuk menjalankan environment development TsunderePay di mesin Anda, ikuti instruksi berikut:

1. **Clone repositori**
```bash
git clone [https://github.com/dimasadiluhur/tsundere-pay.git](https://github.com/dimasadiluhur/tsundere-pay.git)
cd tsundere-pay

```

2. **Install dependensi**
```bash
npm install

```


3. **Jalankan Development Server**
```bash
npm run dev

```


Buka `http://localhost:3000` di browser Anda.

## Struktur Direktori Utama

```text
├── public/
│   ├── assets/           # Aset statis dan karakter
│   └── demo.gif          # Demo rekaman interaksi aplikasi
├── src/
│   ├── app/              # Routing utama dan layout Next.js
│   ├── components/       # Komponen UI modular (Shadcn, Web3 Provider)
│   ├── config/           # Konfigurasi client Web3 (Wagmi)
│   └── lib/              # Utilitas dan helper functions

```

## Atribusi Aset

Proyek ini tidak akan terwujud tanpa aset dari komunitas yang luar biasa:

* **Desain Karakter:** Didesain oleh [studentspub](https://studentspub.itch.io/).
* **Sintesis Suara (Jika Aktif):** Didukung oleh [VOICEVOX](https://voicevox.hiroshiba.jp/) (Shikoku Metan).

## Kreator

**Dimas Adiluhur Panggarbesi**

* GitHub: [@dimasadiluhur](https://www.google.com/search?q=https://github.com/dimasadiluhur)
* Instagram: [@dimasadiluhur](https://www.google.com/search?q=https://instagram.com/dimasadiluhur)

## Lisensi

Didistribusikan di bawah [MIT License](https://choosealicense.com/licenses/mit/). Silakan digunakan, dimodifikasi, dan dipelajari untuk pengembangan perangkat lunak lebih lanjut.

---

*Dibuat dengan dedikasi dan sedikit omelan Tsundere.*
