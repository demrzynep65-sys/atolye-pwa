# 00:40 Atölye Dosyası — Master Blueprint (v1.0)

## 01. Contract (Kimlik & Teknik Sözleşme)
- **Proje:** 00:40 Atölye Dosyası (PWA / Capacitor mobil noir dedektif simülatörü)
- **Dil:** TR / EN destekli yapı
- **Görsel Sözleşme:** 16:9 sinematik kadraj, derin gölgeler, çelik grisi ve kehribar vurgular; sahne görsellerinde HUD/metin/rozet yok
- **İsimlendirme:** `scene-*`, `evidence-*`, `env-*`, `suspect-*` (tekil ID'ler tüm JSON, pano ve diyalog kayıtlarında değişmez)
- **Ses Bütçesi:** Yağmur döngüsü, lamba vızıltısı, daktilo tıkı, UV anahtar sesi, sorgu gerilim altlığı (ilk dokunuşta başlar, sessiz mod destekli)

## 02. Graph (Sahne & Gezinme Grafı)
- `scene-title` → `scene-intro` → `scene-workshop`
- `scene-workshop` ↔ `env-workbench`, `env-locker`, `env-props`
- `scene-workshop` ↔ `scene-autopsy` ↔ `scene-lab`
- `scene-lab` / `scene-workshop` → `scene-office` → `scene-interrogation`
- Tetiklenen ara sahne: `scene-flashback`

## 03. Evidence (Delil & Lab Durumları)
- `evidence-safe` (Kasa Menteşesindeki Lif): `raw` → `lab_micro` → `board_card`
- `evidence-solvent` (Çözücü Şişesi): `raw` → `lab_chem` → `board_card`
- `evidence-note` (00:40 Not / Fiş): `raw` → `uv_scan` → `board_card`
- `evidence-wrist-close` (Bilek / Kimyasal İz): `raw` → `uv_scan` → `board_card`

## 04. Props (Çevre Eşyaları Havuzu — Delil Değil)
- Kahve Kupası (`prop-coffee`)
- Küllük (`prop-ashtray`)
- Kırık Cep Saati (`prop-watch`)
- Kablolar & El Aletleri (`prop-tools`)

## 05. Interrogation (Sorgu & Çelişki Matrisi)
- **Kenan D.** (`suspect-kenan`): `evidence-safe` (`lab_micro`) ile çelişir.
- **Mert K.** (`suspect-mert`): `evidence-note` (`uv_scan`) ile çelişir.
- **Selin T.** (`suspect-selin`): `evidence-wrist-close` + `evidence-solvent` ile çelişir.

## 06. Asset Queue (Durum Özeti)
- **Mevcut / Bekleyen:** Sahne ve çevre görselleri kademeli tamamlanıyor.
- **Öncelikli Kuyruk:** Tekil şüpheli portreleri + duygu varyantları, `raw / uv` eşleşmeli lab kareleri, mikro UI/pano damga varlıkları.

## 07. Handoff (Oturum Çıkış Notu)
- **Tamamlanan:** `blueprint-01-07.md` ve `game-state.json` iskeleti oluşturuldu.
- **Kilitlenen Karar:** Sorgu çelişkileri `board_card` durumundaki delillere bağlanır.
- **Sonraki Tek Aksiyon:** Mevcut `index.html` (veya PWA çekirdeğini) `game-state.json` ile okuyup tek sahnelik dikey dilimi test etmek.
