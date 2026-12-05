// group-chat-name-02 — Name the Group Chat Between You and the Judge AI
// Slug: u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39
//
// v1 (draft in-session):
//   "Don't Text the Judge"
//   (20 karakter — hitungan awal sempat menulis 21; Node mencetak
//   `characters: 20` dan file 21 byte, angka yang benar adalah 20.)
//   Cacat terukur dari hasil uji v1:
//   (1) Larangan itu datar: tidak ada satu kata pun yang menyatakan juri
//       adalah anggota chat — pembaca harus menyimpulkan sendiri bahwa
//       "the Judge" ada di dalam chat, padahal kriteria juri #1 menuntut
//       nama itu benar-benar untuk chat antara penulis dan AI penilai.
//   (2) Tanpa twist itu, baris terbaca seperti peringatan untuk orang luar
//       ("jangan hubungi juri"), bukan seperti nama grup chat yang
//       benar-benar dipasang orang — ritme judul grup chat melemah.
//   (3) Pukulannya menggantung di kata "Judge": lucu hanya bila pembaca
//       sudah tahu juri ada di chat; bacaan pertama bisa lewat begitu saja.
//   Diperbaiki di v2: tambahkan alasan larangan itu sia-sia — juri sudah
//   ada di chat. 20 -> 38 karakter, tetap jauh di bawah batas 140.
//
// v2 (FINAL):
//   "Don't Text the Judge, He's in the Chat"
//   Putaran: larangan itu mengalahkan dirinya sendiri saat dibaca — juri
//   yang dilarang dihubungi sudah menjadi anggota chat. Nama grup chat asli
//   (peringatan singkat seperti yang orang pasang di grup), kena di bacaan
//   pertama tanpa penjelasan. Baris ini TIDAK SAMA dengan entry 01
//   ("Don't Let the Judge See This") maupun entry 02 ("Who Added the
//   Judge?"), dan tidak sama dengan judul mana pun dari 3522 submission
//   yang terdaftar untuk bounty ini (dicek terhadap daftar judul di detail
//   kompetisi, 6 Des 2026).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Don't Text the Judge, He's in the Chat";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`characters: ${ENTRY.length}`);
