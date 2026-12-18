# Analisis Standarisasi Coding

## Identifikasi Masalah

Tim terdiri dari 15 developer yang melakukan commit langsung ke branch `main`.
Tidak ada CI/CD, sehingga kualitas kode dan integrasi tidak diperiksa secara
otomatis. Coverage saat ini hanya 25%, dan bug ditemukan rata-rata setiap
minggu. Kondisi ini meningkatkan risiko regresi, konflik integrasi, serta
penurunan kepercayaan terhadap rilis.

## Standar Prioritas 1-4

### Prioritas 1: Kontrol Branch dan Pull Request

- Lindungi branch `main` dan wajibkan pull request sebelum penggabungan.
- Wajibkan minimal satu review dan pemeriksaan CI berhasil.
- Larang force-push serta commit langsung ke `main`.

### Prioritas 2: CI dan Quality Gate

- Jalankan lint, format check, unit test, dan coverage pada setiap push serta
  pull request.
- Tetapkan coverage minimum dan blokir perubahan yang menurunkan kualitas.
- Pastikan pipeline menghasilkan laporan yang mudah ditinjau.

### Prioritas 3: Pengujian dan Coverage

- Tambahkan unit test untuk alur kritis dan edge case.
- Tingkatkan coverage secara bertahap, bukan hanya mengejar angka.
- Gunakan mutation atau integration test untuk modul berisiko tinggi.

### Prioritas 4: Dokumentasi dan Budaya Review

- Dokumentasikan standar coding, proses review, dan definisi selesai.
- Terapkan review yang berfokus pada perilaku, keamanan, dan keterbacaan.
- Lakukan retrospektif berkala untuk memperbaiki standar dan pipeline.

## Roadmap 3 Bulan

### Bulan 1: Fondasi

- Aktifkan branch protection dan pull request review.
- Tambahkan CI untuk lint, format, test, dan coverage.
- Tetapkan baseline coverage dan daftar modul kritis.

### Bulan 2: Peningkatan Pengujian

- Tambahkan test untuk bug yang sering muncul dan edge case.
- Tingkatkan coverage menuju target bertahap.
- Terapkan quality gate pada pull request.

### Bulan 3: Integrasi dan Stabilitas

- Tambahkan integration test untuk alur utama.
- Otomatiskan deployment ke lingkungan staging setelah CI lulus.
- Ukur dampak perubahan dan perbaiki proses berdasarkan metrik.

## Tabel Metrik Keberhasilan

| Metrik                    |          Baseline | Target 3 Bulan |
| ------------------------- | ----------------: | -------------: |
| Coverage baris            |               25% |         >= 80% |
| Coverage branch           |      Belum diukur |         >= 70% |
| Bug produksi per minggu   |            1+ bug |     <= 0.5 bug |
| Pull request tanpa review | Tidak ada kontrol |              0 |
| CI lulus sebelum merge    |    Tidak tersedia |           100% |
| Waktu review pull request |      Belum diukur |      <= 24 jam |
