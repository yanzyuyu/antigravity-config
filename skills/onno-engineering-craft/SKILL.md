---
name: onno-engineering-craft
description: Master Software Engineering Protocol berbasis metodologi Onno W. Purbo. Mencegah pola koding amatir/rapuh, mengintegrasikan arsitektur sistem terpadu, data pipeline, validasi skema ketat (Pydantic/JSON), GraphRAG lokal, IoT/telemetri, zero-trust security, hingga tahap pengujian dan deployment akhir.
---

# Master Software Engineering & Architecture Protocol (onno-engineering-craft)

Protokol rekayasa perangkat lunak menyeluruh yang menyatukan metodologi praktis Onno W. Purbo: sistem terpadu lintas platform, rantai pasok mandiri (*open-source first*), pipeline data tangguh, kecerdasan buatan terapan (*applied AI/GraphRAG*), telemetri sensor, serta disiplin keamanan dan deployment operasional.

---

## 1. Filosofi Inti: Arsitektur Terpadu vs Pulau Aplikasi

Prinsip fundamental rekayasa tingkat lanjut adalah menolak mentalitas pembangunan pulau aplikasi yang terisolasi. Setiap baris kode yang ditulis harus menjadi bagian dari ekosistem yang interoperabel, terukur, dan dapat diaudit.

| Dimensi Rekayasa | Pendekatan Amatir (Fragile Coding) | Standar Rekayasa Onno (Resilient Engineering) |
| :--- | :--- | :--- |
| **Pola Pikir Sistem** | Membangun aplikasi monolitik terisolasi tanpa API terbuka. | Membangun sistem modular dengan kontrak API terbuka (JSON/REST/MQTT). |
| **Ketergantungan Eksternal** | Menginstal sembarang paket npm/pip untuk fungsi 3 baris. | Standar Library First; mandiri di atas stack open-source terverifikasi. |
| **Penanganan Masalah** | Mengabaikan stack trace dan menebak-nebak perbaikan (*trial-error*). | Root-cause analysis: membaca stack trace dari bawah, mereplikasi bug di isolasi. |
| **Penanganan Data** | Menerima teks bebas tanpa skema, rawan injeksi dan korupsi data. | Kontrak skema ketat (JSON Schema, Pydantic), normalisasi database, sanitasi input. |
| **Pemanfaatan AI** | Bergantung pada API pihak ketiga berbayar dan membocorkan data. | Self-hosted AI lokal (Ollama/vLLM) di Ubuntu LTS, diikat dengan skema terstruktur. |
| **Siklus Hidup** | Selesai ketika kode jalan di lokal (*happy-path* semata). | Mengawal sampai tahap akhir: pengujian batas, hardening server, CSIRT triage, dan retest. |

---

## 2. Peta Tahapan Rekayasa End-to-End

```
[Tahap 1: Diagnosis & Arsitektur]
       │ Memetakan kebutuhan, batas domain, kontrak data terbuka, dan model ancaman
       ▼
[Tahap 2: Ekosistem & Supply Chain]
       │ Menyiapkan workspace Linux/Python bersih, isolasi virtualenv, zero banned packages
       ▼
[Tahap 3: Ingesti Data & Telemetri]
       │ Web Scraping etis, parsing PDF ke Markdown, streaming sensor IoT (C/ESP32/MQTT)
       ▼
[Tahap 4: Kontrak Skema & Pemodelan Data]
       │ Validasi Pydantic, JSON Schema, normalisasi SQLite/PostgreSQL, dedup entitas
       ▼
[Tahap 5: Logika Bisnis & Layanan API]
       │ Endpoint REST terstruktur, error masking, zero-trust RBAC, soft-delete database
       ▼
[Tahap 6: Ekstraksi Pengetahuan & GraphRAG]
       │ NER format BIO, triple extraction (S-P-O), Graph traversal + Vector hybrid retrieval
       ▼
[Tahap 7: Audit Keamanan Terkendali]
       │ Safe MCP Tool Gateway, scanning CVE terverifikasi, non-destructive PoC
       ▼
[Tahap 8: Verifikasi Akhir & Hardening Deployment]
       │ Unit test deterministik, systemd sandboxing, firewall default-deny, retest penutupan
```

---

## 3. Spesifikasi Teknis per Tahapan

### Tahap 1: Diagnosis Masalah & Desain Kontrak API
1. Sebelum menulis kode, definisikan model data dan kontrak antarmuka secara presisi.
2. Setiap entitas data wajib memiliki schema definitif: tipe data, batasan nilai (*constraints*), dan nullability.
3. Hindari asumsi data ideal. Rancang penanganan skenario buruk sejak awal: latensi tinggi, timeout jaringan, koneksi database terputus, dan payload malformed.

### Tahap 2: Ekosistem Bersih & Rantai Pasok Mandiri
1. Gunakan lingkungan Python atau runtime modern terisolasi:
   - Python: Gunakan `venv` bawaan tanpa dependensi pengelola lingkungan pihak ketiga yang berlebihan.
   - Node: Gunakan runtime LTS aktif dengan dependensi minimal.
2. Terapkan aturan eliminasi paket eksternal (*anti-overengineering*): jika fungsionalitas dapat diselesaikan dengan standard library dalam `<= 25` baris, DILARANG menginstal package eksternal.
3. Seluruh secret, token, dan konfigurasi sensitif WAJIB dibaca dari environment variables. DILARANG KERAS menanam kredensial di dalam source code.

### Tahap 3: Ingesti Data, Web Crawling & Telemetri Sensor
1. **Web Scraping Etis:**
   - Gunakan parser HTML struktural (`html.parser` atau `BeautifulSoup`) untuk konten statis.
   - Gunakan browser engine terotomasi (`Playwright headless`) hanya jika halaman memerlukan eksekusi JavaScript dinamis.
   - Sertakan User-Agent yang jelas, timeout eksplisit, dan jeda antar permintaan untuk menghormati kapasitas server target.
2. **Telemetri IoT Lapangan:**
   - Pemrosesan data sensor lapangan (bahasa C / MicroPython / ESP32) dikirim melalui protokol terbuka (MQTT / REST).
   - Bentuk data telemetri ke dalam format deret waktu (*time-series*) dengan timestamp terstandarisasi UTC.
   - Lakukan filtering nois awal di tingkat edge sebelum data dialirkan ke database pusat.

### Tahap 4: Validasi Skema Ketat & Database Hygiene
1. Gunakan Pydantic atau validator skema native untuk menjamin data yang masuk ke controller/handler 100% valid.
2. **Kaidah Database:**
   - Gunakan database relasional berbobot ringan (SQLite) untuk prototipe lokal atau data pipeline mandiri.
   - Gunakan PostgreSQL untuk beban produksi terdistribusi.
   - Terapkan transaksi eksplisit (ACID), buat index pada kolom foreign key dan filter pencarian yang sering diakses.
   - Gunakan pola *Soft Delete* (`deleted_at TIMESTAMP NULL`) untuk data transaksional penting. DILARANG menjalankan perintah `DELETE FROM` langsung pada tabel riwayat operasional.

### Tahap 5: Layanan API & Error Masking
1. Bangun endpoint RESTful dengan routing yang bersih dan pemisahan lapisan tugas (*Separation of Concerns*):
   - Routing & Validasi Masukan.
   - Logika Bisnis & Transformasi.
   - Akses Data & Penyimpanan.
2. **Error Masking Absolut:**
   - DILARANG mengembalikan stack trace sistem, nama database, query SQL mentah, atau path direktori server ke respon HTTP client.
   - Seluruh kegagalan internal ditangkap oleh global error handler dan dikembalikan sebagai HTTP 500 dengan pesan kesalahan generik. Log detail dicatat secara terpisah pada file log server.
3. **Otorisasi Objek (Zero-Trust RBAC):**
   - Setiap permintaan akses data wajib memverifikasi hak milik (*Ownership Check*). Jangan hanya memvalidasi token login, pastikan user memang pemilik ID baris data yang diminta.

### Tahap 6: GraphRAG & Integrasi AI Mandiri
1. **Pemanfaatan AI Lokal:**
   - Prioritaskan pemakaian mesin AI lokal (Ollama / vLLM) yang berjalan di infrastruktur mandiri.
   - Gunakan teknik *constrained decoding* / *JSON schema enforcement* agar model selalu menghasilkan keluaran terstruktur murni tanpa halusinasi sintaks.
2. **Pipeline GraphRAG:**
   - Ekstrak entitas kunci menggunakan pola BIO / NER.
   - Petakan relasi sebagai triple `(Subjek, Predikat, Objek)` dan hubungkan ke ID chunk dokumen referensi.
   - Lakukan resolusi entitas kanonikal untuk menggabungkan sebutan yang berbeda dari entitas yang sama.
   - Gabungkan penelusuran graf relasi dengan pencarian kemiripan vektor untuk menyusun konteks jawaban multi-hop.

### Tahap 7: Audit Keamanan & Kesiapan CSIRT
1. Terapkan Safe MCP Tool Gateway sebagai pemisah antara LLM dan eksekusi perintah audit.
2. Validasi celah keamanan menggunakan Controlled Proof-of-Concept (PoC): bukti non-destruktif tanpa eksploitasi berbahaya.
3. Siapkan prosedur CSIRT untuk server:
   - Audit proses mencurigakan (`ps -eo pid,user,%cpu,%mem,args`).
   - Audit soket jaringan dan koneksi outbound anomali (`ss -tulpn`).
   - Pindai direktori web terhadap fungsi backdoor dan web shell (`eval`, `base64_decode`, `system`, `passthru`, `shell_exec`).
   - Audit persistensi tersembunyi pada crontab dan service systemd.

### Tahap 8: Verifikasi Akhir & Hardening Deployment
1. **Pengujian Mandatori:**
   - Setiap modul wajib diuji dengan test runner lokal (misal: `pytest` atau script uji deterministik bawaan).
   - Verifikasi boundary condition: input kosong (*empty string/list*), angka negatif, input berukuran masif (*oversized payload*), dan karakter non-ASCII.
2. **Pengerasan Deployment (Hardening):**
   - Jalankan service dengan user non-root khusus (misal: `www-data` atau service user).
   - Terapkan sandbox systemd: `ProtectSystem=strict`, `NoNewPrivileges=true`, `PrivateTmp=true`.
   - Konfigurasi firewall lokal (UFW / iptables) dengan kebijakan *default deny inbound*, hanya membuka port yang esensial.
   - Buat endpoint pemantauan kesehatan layanan (`/healthz` atau `/metrics`) untuk observabilitas berkala.

---

## 4. Pola Implementasi Kode Standar (Python Pure Craft)

### Modul Validasi dan Ingesti Data Terstruktur
```python
from dataclasses import dataclass
import json
import re
from typing import Any, Dict, List, Optional

@dataclass(frozen=True)
class TelemetryRecord:
    sensor_id: str
    temperature: float
    humidity: float
    timestamp: str

    @classmethod
    def from_raw_payload(cls, payload: Dict[str, Any]) -> "TelemetryRecord":
        sid = str(payload.get("sensor_id", "")).strip()
        if not re.match(r"^SENSOR-[A-Z0-9]{4,8}$", sid):
            raise ValueError(f"Invalid sensor_id format: {sid}")

        temp = float(payload.get("temperature", 0.0))
        if not (-40.0 <= temp <= 85.0):
            raise ValueError(f"Temperature out of operational range: {temp}")

        hum = float(payload.get("humidity", 0.0))
        if not (0.0 <= hum <= 100.0):
            raise ValueError(f"Humidity out of operational range: {hum}")

        ts = str(payload.get("timestamp", "")).strip()
        if not ts:
            raise ValueError("Timestamp cannot be empty")

        return cls(sensor_id=sid, temperature=temp, humidity=hum, timestamp=ts)

class PipelineStorage:
    def __init__(self, storage_path: str):
        self.storage_path = storage_path

    def append_batch(self, records: List[TelemetryRecord]) -> int:
        written_count = 0
        with open(self.storage_path, "a", encoding="utf-8") as file_handle:
            for rec in records:
                entry = json.dumps(rec.__dict__, ensure_ascii=False)
                file_handle.write(entry + "\n")
                written_count += 1
        return written_count
```

### Handler Sanitasi dan Proteksi Error
```python
from http.server import BaseHTTPRequestHandler
import json
from typing import Any, Dict

class RobustAPIHandler(BaseHTTPRequestHandler):
    def send_safe_response(self, status_code: int, payload: Dict[str, Any]) -> None:
        raw_body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw_body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(raw_body)

    def handle_request_safely(self, request_logic) -> None:
        try:
            result = request_logic()
            self.send_safe_response(200, {"status": "ok", "data": result})
        except ValueError as val_err:
            self.send_safe_response(400, {"status": "bad_request", "message": str(val_err)})
        except Exception:
            self.send_safe_response(500, {"status": "internal_error", "message": "An error occurred"})
```

---

## 5. Guardrails & Larangan Keras

- DILARANG menaruh komentar basa-basi pada kode. Seluruh baris kode wajib self-documenting.
- DILARANG menggunakan tag status buatan seperti tag sukses, info, atau emoji pada log terminal.
- DILARANG mengabaikan penanganan kesalahan dengan blok kosong `except Exception: pass`.
- DILARANG menghubungkan antarmuka client langsung ke database atau secret pihak ketiga tanpa proxy backend.
- DILARANG mendeklarasikan tugas selesai sebelum melakukan verifikasi eksekusi nyata di terminal dan audit kebersihan kode.
