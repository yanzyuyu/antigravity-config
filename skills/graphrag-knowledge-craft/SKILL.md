---
name: graphrag-knowledge-craft
description: Membangun pipeline data, konversi dokumen PDF ke corpus Markdown, semantic chunking, Named Entity Recognition (NER), resolusi entitas kanonikal, Knowledge Tree, Knowledge Graph triples, dan arsitektur GraphRAG dengan Local LLM sesuai metodologi Onno W. Purbo.
---

# Knowledge Graph & GraphRAG Engineering Protocol (graphrag-knowledge-craft)

Standar rekayasa corpus dokumen, knowledge base, dan GraphRAG berbasis open-source untuk mentransformasi arsip dokumen statis menjadi basis pengetahuan aktif dan terstruktur.

---

## 1. Fondasi Arsitektur Pipeline

Pipeline pemrosesan data mengikuti aliran bertahap:
`Dokumen Sumber (PDF/Text/HTML) -> Audit Kualitas -> Ekstraksi Markdown Bersih -> Normalisasi & Metadata -> Semantic Chunking -> Ekstraksi Entitas & Relasi (NER + Triples) -> Resolusi Entitas Kanonikal -> Knowledge Tree & Knowledge Graph -> Indexing Hybrid (Vektor + Subgraph) -> GraphRAG Query Synthesis`.

| Tahap Pipeline | Masukan | Keluaran Utama | Jaminan Kualitas |
| :--- | :--- | :--- | :--- |
| **Audit Kualitas** | File PDF mentah | Metrik teks vs raster | Deteksi scanned document, cegah garbage input |
| **Ekstraksi Struktur** | PDF digital / OCR | Markdown terstruktur | Preservasi hierarki heading (#, ##, ###) dan tabel |
| **Pembersihan & Metadata** | Raw text / Markdown | Clean corpus + JSONL | Eliminasi running header/footer, hyphenation repair |
| **Semantic Chunking** | Clean markdown | JSONL chunk semantik | Chunk terikat heading konteks, bukan fixed char split |
| **Ekstraksi Entitas & Relasi**| Chunks | `entities.csv`, `relations.csv` | Format Subjek-Predikat-Objek tervalidasi |
| **Entity Resolution** | Mentions mentah | Canonical entities | Dedup sinonim, akronim, dan variasi penulisan |
| **Knowledge Graph** | Canonical triples | Node-Edge Graph / Adjacency | Pemetaan relasi hierarkis dan multi-hop |
| **GraphRAG Engine** | Query pengguna | Konteks Vektor + Subgraph | Jawaban akurat tanpa halusinasi relasional |

---

## 2. Standar Operasional Prosedur (SOP)

### Tahap 1: Audit Kualitas Dokumen Sumber
Sebelum memproses PDF ke corpus, jalankan pemeriksaan integritas:
1. Pastikan PDF memiliki layer teks digital (`pdftotext` menghasilkan output bermakna).
2. Jika PDF adalah pindaian murni (scanned image), lakukan OCR terarah menggunakan OCR engine lokal sebelum masuk pipeline teks.
3. Identifikasi enkripsi file, layout multi-kolom, dan artefak font kotor.

### Tahap 2: Ekstraksi Bersih & Preservasi Hierarki Markdown
1. Ekstraksi wajib mempertahankan struktur semantik dokumen:
   - Heading Level 1 (`#`) untuk Bab / Judul Utama.
   - Heading Level 2 (`##`) untuk Subbab.
   - Heading Level 3 (`###`) untuk Sub-bagian.
2. Pertahankan representasi tabel dalam sintaks Markdown atau JSON terstruktur.
3. Bersihkan running header buku, nomor halaman berulang, dan footer repetitif.
4. Perbaiki kata yang terputus tanda hubung di akhir baris (*hyphenation joining*).

### Tahap 3: Semantic Heading-Aware Chunking
1. DILARANG menggunakan pemotongan karakter arbitrer (seperti potongan kaku per 500 karakter) yang memutus kalimat atau tabel di tengah jalan.
2. Potong berdasarkan batas logis section atau heading.
3. Setiap unit chunk wajib menyertakan metadata lengkap dalam format JSONL:
   - `chunk_id`: Identifier unik berurutan.
   - `document_source`: Nama file sumber dokumen.
   - `page_start` & `page_end`: Rentang halaman referensi.
   - `heading_hierarchy`: Jalur hirarki konteks (contoh: `BAB 3 > 3.2 Arsitektur Pipeline`).
   - `content`: Teks isi chunk yang telah dibersihkan.

### Tahap 4: Ekstraksi Entitas, Konsep, dan Relasi (NER & Triples)
1. Ekstraksi entitas kunci menggunakan model NLP lokal atau prompt LLM dengan schema terikat:
   - `PERSON`: Tokoh, pengembang, peneliti.
   - `ORGANIZATION`: Institusi, kampus, perusahaan, lembaga negara.
   - `TECHNOLOGY`: Perangkat lunak, protokol, hardware, framework.
   - `CONCEPT`: Teori, terminologi teknis, metode komputasi.
2. Ekstraksi relasi dalam bentuk triple deklaratif:
   - `(Subjek, Predikat, Objek)`
   - Contoh: `(Ollama, BERJALAN_DI, Ubuntu)`, `(RAG, MEMBUTUHKAN, Vector_Database)`.

### Tahap 5: Resolusi Entitas Kanonikal (Entity Resolution)
1. Gabungkan mention yang merujuk pada entitas identik:
   - Contoh: `Pak Onno`, `Onno W Purbo`, `Kang Onno` -> kanonikal `Onno W. Purbo`.
2. Normalisasi akronim dengan bentuk panjangnya:
   - Contoh: `KB`, `Knowledge Base` -> kanonikal `Knowledge Base`.
3. Buat kamus pemetaan kanonikal (`canonical_map.json`) untuk mencegah fragmentasi graph.

### Tahap 6: Konstruksi Knowledge Tree & Knowledge Graph
1. **Knowledge Tree:** Bangun taksonomi hirarkis dari domain dokumen (`Root -> Kategori -> Sub-kategori -> Entitas`).
2. **Knowledge Graph:** Simpan relasi antar entitas sebagai graph berbasis node dan edge. Setiap relasi wajib memiliki rujukan chunk ID sebagai *ground truth provenance*.

### Tahap 7: Retrieval Hybrid & GraphRAG Synthesis
1. Saat menerima query pengguna:
   - Jalankan retrieval kemiripan vektor untuk menangkap kemiripan semantik teks.
   - Jalankan graph traversal 1 hingga 2 hop dari entitas yang diekstrak dalam query untuk menangkap relasi struktural tersembunyi (*multi-hop reasoning*).
2. Gabungkan konteks teks chunk dan jalur relasi graph menjadi payload konteks prompt.
3. Sintesis jawaban menggunakan LLM lokal (seperti Ollama / vLLM) dengan instruksi strictly grounded:
   - Jika informasi tidak ada dalam dokumen referensi atau subgraph, model wajib menolak berspekulasi.

---

## 3. Eksekusi Script Pipeline Standar

### Ekstraksi dan Cleaning PDF ke Markdown
```bash
python3 -c "
import sys, re, pypdf

reader = pypdf.PdfReader(sys.argv[1])
pages_text = []
for idx, page in enumerate(reader.pages):
    txt = page.extract_text() or ''
    cleaned = re.sub(r'^[0-9]+\s*$', '', txt, flags=re.MULTILINE)
    pages_text.append(f'<!-- PAGE {idx+1} -->\n' + cleaned)

output_text = '\n'.join(pages_text)
output_text = re.sub(r'(\w+)-\n(\w+)', r'\1\2', output_text)
with open(sys.argv[2], 'w', encoding='utf-8') as f:
    f.write(output_text)
" input.pdf corpus_clean.md
```

### Ekstraksi Chunk Semantik ke JSONL
```bash
python3 -c "
import sys, json, re

with open(sys.argv[1], 'r', encoding='utf-8') as f:
    content = f.read()

sections = re.split(r'(?m)(?=^#{1,3}\s+)', content)
chunks = []
for idx, sec in enumerate(sections):
    sec = sec.strip()
    if not sec:
        continue
    first_line = sec.split('\n')[0]
    chunks.append({
        'chunk_id': idx,
        'heading': first_line,
        'content': sec,
        'char_count': len(sec)
    })

with open(sys.argv[2], 'w', encoding='utf-8') as f:
    for c in chunks:
        f.write(json.dumps(c, ensure_ascii=False) + '\n')
" corpus_clean.md chunks.jsonl
```

---

## 4. Guardrails & Larangan Keras

- DILARANG melakukan *brute force vector split* (fixed-length token cutting) tanpa memperhatikan batas paragraf dan heading.
- DILARANG menjejalkan chunk berkualitas rendah, noise OCR, atau teks rusak langsung ke dalam embedding model.
- DILARANG membangun Knowledge Graph tanpa canonical deduplication, karena akan menghasilkan pulau entitas yang terisolasi dan bias.
- DILARANG membiarkan model mengarang relasi (hallucination); setiap edge pada graph wajib memiliki referensi dokumen asal.
