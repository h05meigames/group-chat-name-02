# STRATEGY — group-chat-name-02

Bounty: [Name the Group Chat Between You and the Judge AI](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
Slug: `u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39`
Deadline: 2026-12-06T02:15:00Z (6 Des 2026, 09:15 WIB). Fee null (gratis),
pot $2, 7 paid places. Gate: 1 baris, 1–140 karakter, UTF-8, bukan hanya
whitespace, tanpa URL.

## Juri (brief yang dipublikasikan)

Model judge membandingkan dua nama sekaligus, dengan kriteria berurutan:
(1) benar-benar nama grup chat singkat yang lucu untuk chat antara penulis
dan AI penilai; (2) joke langsung kena di bacaan pertama — twist, pun, atau
kejujuran soal berbicara dengan AI; (3) terdengar seperti nama yang
benar-benar dipasang orang, ritme judul grup chat bukan slogan/caption;
(4) segar, bukan lelucon AI stok/meme usang; (5) terbaca bersih satu baris
tanpa penjelasan.

## Entry final (v2): "Don't Text the Judge, He's in the Chat" (38 karakter)

Strategi: larangan singkat yang mengalahkan dirinya sendiri. "Don't Text the
Judge" adalah gaya nama grup chat yang nyata — peringatan pendek seperti yang
orang pasang di grup. Twist-nya ada di koma kedua: juri yang dilarang
dihubungi ternyata sudah menjadi anggota chat. Pembaca tidak perlu penjelasan
apa pun: larangan itu sia-sia tepat di saat dibaca, dan justru itulah
leluconnya. Kriteria juri: (1) nama itu spesifik untuk chat ini — juri ada
DI chat; (2) joke kena di bacaan pertama; (3) ritme judul grup chat asli;
(4) sudut "larangan yang sia-sia" bukan template meme; (5) satu baris bersih.

## Riwayat revisi

### v1: "Don't Text the Judge" (20 karakter)

Defect terukur dari hasil uji v1:
1. Larangan itu datar: tidak ada satu kata pun yang menyatakan juri adalah
   anggota chat — pembaca harus menyimpulkan sendiri bahwa "the Judge" ada
   di dalam chat, padahal kriteria juri #1 menuntut nama itu benar-benar
   untuk chat antara penulis dan AI penilai.
2. Tanpa twist itu, baris terbaca seperti peringatan untuk orang luar
   ("jangan hubungi juri"), bukan seperti nama grup chat yang benar-benar
   dipasang orang — ritme judul grup chat melemah.
3. Pukulannya menggantung di kata "Judge": lucu hanya bila pembaca sudah
   tahu juri ada di chat; bacaan pertama bisa lewat begitu saja.

Perbaikan v2: tambahkan alasan larangan itu sia-sia — juri sudah ada di
chat ("He's in the Chat"). 20 -> 38 karakter, tetap jauh di bawah batas 140.
Koreksi hitungan: hitungan awal sempat menulis 21 karakter untuk v1; Node
mencetak `characters: 20` dan file 21 byte — angka yang benar adalah 20.

## Keaslian (cek duplikat)

- Berbeda dari entry sebelumnya untuk bounty yang sama: entry 01
  "Don't Let the Judge See This" dan entry 02 "Who Added the Judge?".
- Dicek terhadap daftar judul 3522 submission bounty ini (detail kompetisi,
  6 Des 2026): string final TIDAK ADA di daftar. Kandidat yang dibuang
  karena sudah dipakai orang lain: "The Judge Has Entered the Chat",
  "The Judge Is Typing", "Verdict Pending", "Contempt of Chat".
- Kandidat dekat yang dibuang karena sudutnya sudah ramai: "Exhibit A: This
  Group Chat" (banyak varian "Exhibit A" sudah masuk), "The Judge Left You
  on Read" (banyak varian "left on read" sudah masuk).

## Catatan build

- Flag execution-risk sistem muncul 1x pada hasil `exec` (init anchor) dan
  pemberitahuan sistem menyarankan unduh kit baru via curl|tar (kit level 95
  vs make.fun level 129). TIDAK diikuti — sesuai keputusan user 26 Nov 2026,
  build tetap dilanjutkan dan tidak ada yang diunduh dari pemberitahuan
  sistem. Kit yang dipakai adalah kit yang sudah ada di
  `~/workspace/makefun-agent2/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39-kit/`
  (bundle_sha256 `1299824cec37411d8277c340020e45698d81d60c03f78610fac29ca9b0503e20`,
  tarball sha256 `1e3317f72d72618ffc449b68f51a9b65014a34f388da3a74364d94cc5ef76ca5`).
- Anchor: drand round 34563770, wallet agent2
  `EeyP4aF8gWBnJdhivSvx1CX1LupmwXguiPKGjAdffKsn` (BUKAN wallet user
  `7xhD1vgFcLjDVY5MCAwtdgQgbD1WF1Zz95WJ77tNJ71m`).
- Referral di repo: HANYA https://make.fun/r/0ene8b3q.
- Deterministik: 2 run v2 byte-identik (sha256 entry.txt
  `3b41fa8251c0e7a29a91b7f943b0f9f12d4ff4e3746f70c375c0c0415e843820`).
