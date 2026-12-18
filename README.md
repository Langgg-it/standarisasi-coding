# Standarisasi Coding

![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)

## Identitas

- Nama: Gilang Armadani
- NIM: E41251124

## Deskripsi

Proyek ini mendemonstrasikan standarisasi coding melalui unit test,
linting, formatting, coverage, dan integrasi CI menggunakan GitHub Actions.
`ShoppingCart` menyediakan operasi dasar untuk menambah, menghapus,
menghitung subtotal dan total, menghitung jumlah item, serta mengosongkan
keranjang.

## Teknologi

- Node.js 20
- Jest 29
- ESLint 8
- Prettier 3
- GitHub Actions

## Cara Menjalankan

```powershell
npm install
npm test
npm run test:coverage
npm run lint
npm run format:check
npm run coverage:check
```

## Struktur Folder

```text
standarisasi-coding/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   ├── User.js
│   └── ShoppingCart.js
├── tests/
│   ├── User.test.js
│   └── ShoppingCart.test.js
├── ANALISIS.md
├── jest.config.js
├── package.json
└── README.md
```
