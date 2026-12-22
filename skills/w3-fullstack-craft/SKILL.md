---
name: w3-fullstack-craft
description: Standar rekayasa full-stack multi-techstack hasil ekstraksi kurikulum W3Schools (HTML5, Modern CSS, JavaScript ES6+, Python, dan SQL). Menjamin eliminasi pola koding amatir, kepatuhan semantik, async flow tanpa race-condition, proteksi injeksi SQL, dan pengujian deterministik hingga deployment akhir.
---

# Full-Stack Engineering Standard Protocol (w3-fullstack-craft)

Protokol rekayasa perangkat lunak multi-techstack yang menyatukan standar kurikulum resmi W3Schools (HTML5, Modern CSS, JavaScript ES6+, Python, dan SQL) untuk memastikan kode bersih, tahan uji, aman dari kerentanan, dan terverifikasi hingga tahap akhir produksi.

---

## 1. Matriks Anti-Amateur Coding across 5 Techstacks

| Techstack | Kebiasaan Amatir (Fragile Code) | Standar Engineering W3Schools |
| :--- | :--- | :--- |
| **HTML5** | Div-Soup (`<div>` bertingkat), tag non-semantik, form tanpa label pasangan. | Elemen semantik (`main`, `nav`, `section`, `article`, `header`, `footer`), input type spesifik, `label for`, atribut `required`. |
| **CSS3** | Float hacks, posisi absolut acak, warna hex/rgba mentah, CSS framework ratusan KB. | Modern CSS Grid & Flexbox, CSS custom properties, warna native OKLCH, fluid typography (`clamp()`), dan responsive design murni. |
| **JavaScript** | Callback hell, mutasi variabel global (`var`), polling DOM repetitif, unhandled promise rejections. | Asynchronous `async/await` dengan try-catch, event delegation, `const/let`, immutable array methods (`map`, `filter`, `reduce`), `AbortController`. |
| **Python** | Bare `except:` tanpa tipe error, string concatenation query SQL, loop manual tanpa comprehensions. | Type hinting, context managers (`with`), dataclasses, generator expressions, modul standard library native, defensive validation. |
| **SQL** | Injeksi SQL via string formatting, `SELECT *` membabi buta, ketiadaan index foreign key, transaksi tanpa rollback. | Parameterized queries / prepared statements, transaksi ACID eksplisit, indexing kolom pencarian, schema constraints (NOT NULL, FK). |

---

## 2. Alur Rekayasa 7 Tahap (End-to-End Delivery)

```
[Tahap 1: Semantik & Aksesibilitas] ──► [Tahap 2: Desain Responsif & Layout]
                                                          │
[Tahap 4: Backend & Kontrak API]   ◄── [Tahap 3: Reaktivitas Klien Async]
           │
           ▼
[Tahap 5: Persistensi SQL Transaksional] ──► [Tahap 6: Pengujian Deterministik]
                                                              │
                                                              ▼
                                            [Tahap 7: Hardening & Deployment]
```

### Tahap 1: Fondasi Semantik Dokumen (HTML5)
1. Setiap dokumen web wajib memiliki deklarasi doctype `<!DOCTYPE html>` dan atribut `lang` pada elemen `<html>`.
2. Struktur tata letak wajib menggunakan kontainer semantik: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, dan `<footer>`.
3. Setiap elemen input pada formulir wajib memiliki pasangan `<label>` dengan relasi atribut `for` dan `id` yang identik untuk menjamin aksesibilitas (a11y).
4. Gunakan tipe input modern (`email`, `number`, `url`, `tel`, `date`) lengkap dengan atribut pembatas (`min`, `max`, `pattern`, `required`).

### Tahap 2: Tata Letak Responsif & Variabel Desain (CSS3)
1. Bangun tata letak 2 dimensi menggunakan **CSS Grid** dan tata letak 1 dimensi menggunakan **Flexbox**.
2. Gunakan arsitektur warna terstandarisasi berbasis ruang warna native modern (`oklch()`) dengan rasio 60-30-10 (60% background netral, 30% kartu/kontainer sekunder, 10% aksen fokus).
3. DILARANG menggunakan ukuran font statis bernilai piksel kaku untuk elemen judul; gunakan fungsi fluid `clamp(min, preferred, max)` agar otomatis beradaptasi dengan ukuran viewport.
4. Pastikan media queries menggunakan pendekatan mobile-first (`@media (min-width: ...)`).

### Tahap 3: Reaktivitas Asinkron & DOM Hygiene (JavaScript ES6+)
1. Gunakan `const` secara default, dan gunakan `let` hanya jika variabel memerlukan reassignment. DILARANG menggunakan kata kunci `var`.
2. Seluruh pemanggilan jaringan I/O wajib menggunakan `fetch()` yang dibungkus fungsi `async/await` dengan timeout menggunakan `AbortSignal.timeout()`.
3. Pasang pendengar event (*event listeners*) menggunakan teknik event delegation pada kontainer induk daripada memasang puluhan listener pada elemen anak secara repetitif.
4. Tangani kegagalan promise secara deterministik; jangan pernah membiarkan promise rejection tanpa blok tanggap darurat (*error handler*).

### Tahap 4: Layanan Backend & Boundary Sanitasi (Python)
1. Terapkan validasi tipe data pada seluruh parameter input fungsi menggunakan type hints.
2. Gunakan blok `try...except` spesifik (misal: `ValueError`, `KeyError`, `TimeoutError`). DILARANG KERAS menggunakan bare `except Exception: pass` yang membungkam error kritis.
3. Seluruh pembacaan berkas (file I/O), koneksi jaringan, atau cursor database WAJIB menggunakan context manager `with` untuk menjamin pembersihan resource otomatis saat proses selesai atau terinterupsi.

### Tahap 5: Persistensi & Integritas Database (SQL)
1. DILARANG KERAS merangkai query SQL menggunakan interpolasi string atau concatenation (`f"SELECT * FROM users WHERE name = '{name}'"`). Seluruh query berparameter WAJIB menggunakan placeholder (`?` atau `%s`).
2. Terapkan transaksi atomik (`BEGIN TRANSACTION`, `COMMIT`, `ROLLBACK`) untuk operasi bisnis yang melibatkan perubahan data pada lebih dari satu baris atau tabel.
3. Berikan primary key yang jelas dan index pada kolom yang menjadi filter pencarian atau foreign key.
4. Gunakan `SELECT` dengan menyebutkan kolom spesifik yang dibutuhkan; hindari `SELECT *` yang memboroskan memori dan memecahkan kompatibilitas schema.

### Tahap 6: Pengujian Deterministik & Verifikasi Kondisi Batas
1. Uji setiap fungsi terhadap masukan ekstrem (*boundary conditions*):
   - String kosong, string sangat panjang, karakter non-UTF8.
   - Angka nol, bilangan negatif, nilai maksimum integer.
   - Array atau koleksi kosong.
2. Pengujian wajib dijalankan langsung di terminal lokal dan menghasilkan kode keluar nol (*exit code 0*).

### Tahap 7: Hardening, Observabilitas & Deployment Akhir
1. Pastikan seluruh header keamanan HTTP disematkan pada setiap respon server:
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Content-Security-Policy: default-src 'self'`
2. Catat log sistem secara terstruktur tanpa menyertakan kredensial, token otentikasi, atau data pribadi (PII).
3. Konfigurasikan service runner dengan hak akses terbatas (*least privilege non-root execution*).

---

## 3. Pola Referensi Kode Produksi Standar

### Markup Form Semantik dan Aksesibel (HTML5)
```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Portal Registrasi Layanan</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Pendaftaran Sistem Terpadu</h1>
  </header>
  <main>
    <section>
      <form id="registrationForm" method="post" novalidate>
        <div>
          <label for="userName">Nama Lengkap</label>
          <input type="text" id="userName" name="userName" required minlength="3" maxlength="100">
        </div>
        <div>
          <label for="userEmail">Alamat Email</label>
          <input type="email" id="userEmail" name="userEmail" required>
        </div>
        <div>
          <label for="serviceType">Jenis Layanan</label>
          <select id="serviceType" name="serviceType" required>
            <option value="">Pilih layanan...</option>
            <option value="data">Layanan Data</option>
            <option value="telemetri">Layanan Telemetri</option>
          </select>
        </div>
        <button type="submit">Kirim Berkas</button>
      </form>
    </section>
  </main>
  <footer>
    <p>Hak Cipta Terlindungi Sistem Mandiri</p>
  </footer>
  <script src="app.js"></script>
</body>
</html>
```

### Gaya Layout Modern & Responsif (CSS3)
```css
:root {
  --color-bg: oklch(0.98 0.01 240);
  --color-surface: oklch(1.0 0.0 0);
  --color-text: oklch(0.2 0.02 240);
  --color-accent: oklch(0.55 0.22 260);
  --color-border: oklch(0.88 0.01 240);
  --radius-standard: 0.5rem;
}

body {
  margin: 0;
  padding: 0;
  background-color: var(--color-bg);
  color: var(--color-text);
  font-family: system-ui, -apple-system, sans-serif;
  line-height: 1.5;
}

main {
  display: grid;
  grid-template-columns: minmax(300px, 600px);
  justify-content: center;
  padding: clamp(1rem, 5vw, 3rem);
}

section {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-standard);
  padding: 1.5rem;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

input, select, button {
  width: 100%;
  padding: 0.625rem;
  border-radius: var(--radius-standard);
  border: 1px solid var(--color-border);
  box-sizing: border-box;
}

button {
  background-color: var(--color-accent);
  color: #ffffff;
  border: none;
  font-weight: 600;
  cursor: pointer;
}
```

### Klien Jaringan Tahan Banting (JavaScript ES6+)
```javascript
const API_CONFIG = Object.freeze({
  ENDPOINT: "/api/v1/register",
  TIMEOUT_MS: 8000
});

async function submitFormData(payload) {
  try {
    const response = await fetch(API_CONFIG.ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(API_CONFIG.TIMEOUT_MS)
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({ message: "Unknown error" }));
      throw new Error(`HTTP Error ${response.status}: ${errorBody.message}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === "TimeoutError") {
      throw new Error("Request timed out. Please check network connection.");
    }
    throw error;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const formElement = document.getElementById("registrationForm");
  if (!formElement) return;

  formElement.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(formElement);
    const payload = Object.fromEntries(formData.entries());

    try {
      const result = await submitFormData(payload);
      formElement.reset();
    } catch (err) {
      alert(err.message);
    }
  });
});
```

### Validasi Backend dan SQL Parameterized Transaksional (Python)
```python
from dataclasses import dataclass
import re
import sqlite3
from typing import Dict, Any, Optional

@dataclass(frozen=True)
class RegistrationRequest:
    user_name: str
    user_email: str
    service_type: str

    @classmethod
    def validate_and_create(cls, payload: Dict[str, Any]) -> "RegistrationRequest":
        name = str(payload.get("userName", "")).strip()
        if len(name) < 3 or len(name) > 100:
            raise ValueError("Nama lengkap harus antara 3 hingga 100 karakter")

        email = str(payload.get("userEmail", "")).strip()
        if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
            raise ValueError("Format alamat email tidak valid")

        service = str(payload.get("serviceType", "")).strip()
        if service not in ("data", "telemetri"):
            raise ValueError("Jenis layanan tidak dikenali")

        return cls(user_name=name, user_email=email, service_type=service)

class SecureRegistrationRepository:
    def __init__(self, db_path: str):
        self.db_path = db_path
        self._initialize_schema()

    def _initialize_schema(self) -> None:
        with sqlite3.connect(self.db_path) as conn:
            cursor = conn.cursor()
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS registrations (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_name TEXT NOT NULL,
                    user_email TEXT NOT NULL UNIQUE,
                    service_type TEXT NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    deleted_at TIMESTAMP NULL
                )
            """)
            cursor.execute("CREATE INDEX IF NOT EXISTS idx_registrations_email ON registrations(user_email)")
            conn.commit()

    def save_registration(self, reg: RegistrationRequest) -> int:
        with sqlite3.connect(self.db_path) as conn:
            cursor = conn.cursor()
            cursor.execute("BEGIN TRANSACTION")
            try:
                cursor.execute("""
                    INSERT INTO registrations (user_name, user_email, service_type)
                    VALUES (?, ?, ?)
                """, (reg.user_name, reg.user_email, reg.service_type))
                record_id = cursor.lastrowid
                conn.commit()
                return record_id
            except sqlite3.IntegrityError:
                conn.rollback()
                raise ValueError("Email sudah terdaftar dalam sistem")
            except Exception:
                conn.rollback()
                raise
```

---

## 4. Guardrails & Aturan Mutlak

- DILARANG menggunakan string formatting langsung ke query SQL. Selalu gunakan placeholder parameter.
- DILARANG menulis markup HTML yang hanya terdiri dari tag generic `<div>` tanpa makna semantik.
- DILARANG menggunakan warna heksadesimal atau RGB statis usang dalam aturan styling baru; gunakan palet terpadu `oklch()`.
- DILARANG membiarkan request jaringan asinkron tanpa batas waktu timeout.
- DILARANG membungkam pesan error menggunakan blok kosong `except Exception: pass`.
