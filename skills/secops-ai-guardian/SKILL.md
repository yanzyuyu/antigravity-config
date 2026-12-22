---
name: secops-ai-guardian
description: Melakukan penetration testing terkendali berbasis AI, safe MCP tool gateway, audit server terkompromi (forensik web shell & backdoor), penanganan insiden CSIRT, dan hardening keamanan siber sesuai standar Onno W. Purbo.
---

# AI-Assisted Security & Incident Response Protocol (secops-ai-guardian)

Protokol operasional pengujian penetrasi berbasis AI, gateway eksekusi aman, triage insiden server terkompromi, dan pertahanan siber institusional yang teruji.

---

## 1. Prinsip Dasar & Etika Operasional

Tujuan pengujian penetrasi dan audit keamanan bukan untuk merusak atau pamer akses, melainkan membuktikan risiko secara terkendali, memahami dampak teknis, memperbaiki celah, dan meninggalkan sistem dalam kondisi yang jauh lebih aman dari sebelumnya.

| Aspek Operasional | Standar Profesional | Praktik Terlarang (Blackhat / Kecerobohan) |
| :--- | :--- | :--- |
| **Otorisasi & Legalitas** | Surat izin tertulis resmi dan batasan cakupan (Scope) presisi | Menyerang target tanpa persetujuan tertulis eksplisit |
| **Batas Eksekusi** | Controlled Proof-of-Concept (bukti non-destruktif) | Menjalankan eksploit destruktif yang merusak data atau kestabilan |
| **Gateway Perangkat** | Eksekusi melalui typed MCP tool gateway dengan parameter sanitization | Menjalankan raw unvalidated shell script langsung dari LLM |
| **Triage Kompromi** | Identifikasi root cause, isolasi koneksi, preservasi bukti log | Menghapus jejak atau merestart mesin tanpa analisis forensik |
| **Hasil Akhir** | Remediasi menyeluruh, pengerasan konfigurasi, dan retest | Meninggalkan backdoor atau membiarkan sistem dalam kondisi rentan |

---

## 2. Standar Operasional Prosedur (SOP)

### Tahap 1: Rules of Engagement (RoE) & Scope Boundary
1. Sebelum pengujian dimulai, dokumen RoE wajib mendefinisikan:
   - Target IP, domain, dan segmen subnet yang sah.
   - Jam operasional pengujian (maintenance window).
   - Jalur eskalasi darurat jika layanan target mengalami degradasi.
   - Batasan perlindungan data pribadi sesuai regulasi (UU PDP).
2. Sistem di luar scope yang telah disepakati DILARANG diakses atau dipindai.

### Tahap 2: Safe MCP Tool Gateway Architecture
1. Agen AI DILARANG mengeksekusi shell bebas yang tidak divalidasi ke sistem target.
2. Setiap perintah pemindaian atau audit harus dilewatkan melalui schema MCP Gateway:
   - Validasi ketat terhadap karakter injeksi shell (`|`, `;`, `&`, `$`).
   - Argumen terdefinisi secara terstruktur (contoh: target IP, port range, timeout).
   - Pembatasan laju (*rate limiting*) untuk mencegah *Denial of Service* (DoS) tak disengaja.

### Tahap 3: Passive Reconnaissance & OSINT
1. Kumpulkan informasi awal tanpa berinteraksi langsung secara agresif dengan infrastruktur target:
   - Pemetaan DNS dan subdomain dari sertifikat publik (Certificate Transparency Logs).
   - Pengenalan ASN, IP range, dan infrastruktur hosting.
   - Pengecekan reputasi domain dan database kebocoran kredensial publik.

### Tahap 4: Active Enumeration & Vulnerability Discovery
1. Jalankan pemindaian port dan identifikasi service menggunakan profil terukur:
   - Deteksi port terbuka, service banner, dan versi perangkat lunak.
   - Petakan versi komponen yang terdeteksi ke basis data CVE resmi dan National Vulnerability Database (NVD).
   - Periksa skor CVSS untuk memprioritaskan celah kritis.
2. Verifikasi potensi *false positive* sebelum melaporkan temuan.

### Tahap 5: Controlled Proof-of-Concept (PoC) Validation
1. Validasi kerentanan dilakukan hanya sebatas membuktikan keberadaan celah:
   - **Injeksi SQL:** Cukup buktikan logika boolean atau kalkulasi aman (contoh: respons `1=1` vs `1=2`), bukan melakukan dump seluruh database.
   - **Remote Code Execution (RCE):** Cukup buktikan eksekusi dengan perintah harmless (contoh: output `id` atau `uname -a`), dilarang memodifikasi file sistem.
   - **File Upload Vulnerability:** Gunakan file pengujian netral yang mencetak timestamp unik, bukan web shell berbahaya.
2. Dokumentasikan bukti request dan response secara lengkap sebagai bukti audit.

### Tahap 6: Triage Server Terkompromi & CSIRT Incident Response
Saat menangani server yang diduga diretas:
1. **Inspeksi Proses:** Audit proses anomali yang memakai CPU tinggi atau berjalan dari direktori temporer (`/tmp`, `/dev/shm`, `/var/tmp`).
2. **Inspeksi Soket Jaringan:** Periksa koneksi outbound yang mencurigakan (koneksi keluar ke IP antah berantah atau port tunneling).
3. **Deteksi Web Shell:** Pindai direktori web publik untuk file mencurigakan yang berisi fungsi eksekusi kode berbahaya (`eval`, `base64_decode`, `system`, `passthru`, `shell_exec`).
4. **Inspeksi Persistensi:** Periksa crontab sistem (`/etc/crontab`, `/etc/cron.*`, `crontab -l`) dan service systemd siluman.
5. **Timeline Forensik:** Rekonstruksi urutan insiden berdasarkan timestamp modifikasi file (`mtime`, `ctime`) dan log server web / sistem auth.

### Tahap 7: Remediasi, Retest & Hardening
1. Perbaiki akar penyebab kerentanan (patch library usang, perbaiki validasi input pada source code, konfigurasi ulang server).
2. Terapkan prinsip pertahanan berlapis (*defense-in-depth*):
   - Nonaktifkan service dan port yang tidak diperlukan.
   - Pasang aturan firewall ketat (default deny inbound).
   - Konfigurasi proteksi brute-force dan isolasi hak akses (least privilege).
3. Jalankan pengujian ulang (*retest*) untuk memastikan celah telah tertutup sempurna tanpa merusak fungsi bisnis aplikasi.

---

## 3. Toolchain & Skrip Audit Forensik Cepat

### Audit Soket dan Proses Anomali
```bash
ss -tulpn | awk '{print $1, $5, $7}'
ps -eo pid,user,%cpu,%mem,args --sort=-%cpu | head -n 15
```

### Deteksi Jejak Web Shell di Direktori Web
```bash
grep -rnE '(system|passthru|shell_exec|eval|base64_decode)\s*\(' /var/www/html/ --exclude-dir=vendor --exclude-dir=.git
```

### Pemeriksaan Persistensi Crontab Siluman
```bash
for user in $(cut -f1 -d: /etc/passwd); do crontab -u "$user" -l 2>/dev/null; done
ls -la /etc/cron.* /etc/systemd/system/
```

---

## 4. Guardrails & Batasan Absolut

- DILARANG melakukan pengujian pada target apa pun tanpa dokumen Rules of Engagement (RoE) resmi yang sah.
- DILARANG menyuntikkan payload destruktif, malware, ransomware, atau logic bomb ke dalam infrastruktur.
- DILARANG mengekstrak, mendistribusikan, atau mempublikasikan data pribadi (PII) sensitif hasil temuan.
- DILARANG mematikan log server target untuk menyembunyikan aktivitas audit.
- WAJIB membersihkan semua file uji temporer (artefak PoC) setelah validasi selesai.
