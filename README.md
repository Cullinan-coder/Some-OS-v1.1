# Some@OS v1.1 - AI Command Center 🧠

**Some@OS**, çoklu AI ajanlarının bir "Konsey" (Council) yapısı içinde çalışarak projelerinizi yönettiği, kodladığı ve tasarladığı yeni nesil bir İşletim Sistemi/Komuta Merkezidir. "Chief of Staff" modeli ile yönetilen bu sistemde, siz sadece vizyonu belirtirsiniz; gerisini uzman yapay zeka ajanları halleder.

---

## ⚠️ ÖNEMLİ: API Anahtarı Kurulumu (Lütfen Okuyun)

GitHub güvenlik kuralları gereği, proje içerisinde API anahtarları **silinmiştir**. Projeyi hatasız çalıştırmak için:

1.  **`backend`** klasörüne gidin.
2.  **`.env`** dosyasını (veya `.env.example` dosyasını `.env` yaparak) bir metin editörüyle açın.
3.  **`GOOGLE_API_KEY=`** karşısına kendi Google Gemini API anahtarınızı yapıştırın.
4.  Dosyayı kaydedin.

**Not:** Bu işlem yapılmadan sistem çalışmayacaktır. Anahtarlarınızı asla GitHub'a yüklemeyin!

---

## 🎯 Projenin Amacı

Some@OS'un temel amacı, karmaşık yazılım geliştirme ve proje yönetimi süreçlerini otonom AI ajanlarına delege etmektir. Sıradan bir chatbot yerine, her biri kendi alanında uzmanlaşmış (Architect, Coder, Designer, DevOps vb.) bir "Dijital Ordu" emrinize sunulur.

**Temel Felsefe:**
*   **İnsan:** Vizyoner ve Onay Makamı.
*   **Oracle (Lider Ajan):** Baş Yönetici (Chief of Staff). Sizi dinler, ekibi toplar ve rapor verir.
*   **Konsey (The Council):** İşi yapan uzman ajanlar topluluğu.

---

## 🏗️ Mimari ve Teknolojiler

Proje, modern ve hibrit bir mimari üzerine kurulmuştur:

### 1. Backend (The Brain) 🧠
*   **Dil:** Python
*   **Framework:** FastAPI & Uvicorn
*   **AI Orchestration:** CrewAI / LangChain altyapısı
*   **Özellik:** Ajanların kişilikleri (`personas.py`), hafızaları ve işlem yetenekleri burada çalışır.

### 2. Frontend (The Interface) 💻
*   **Framework:** React + Vite
*   **Platform:** Electron (Masaüstü Uygulaması)
*   **Dil:** TypeScript / JavaScript
*   **Stil:** TailwindCSS
*   **Özellik:** Matrix benzeri terminal efektleri, canlı bir "Chat & Command" arayüzü ve entegre tarayıcı.

---

## 🤖 AI Konseyi (The Council)

Sistemin kalbinde yer alan ajanlar:

| Ajan | Rütbe | Görev |
| :--- | :--- | :--- |
| **Oracle** | 👑 Lider | Kullanıcıyla konuşur, görev dağıtır, strateji kurar. |
| **Atlas** | 🗺️ Product Owner | Gereksinimleri ve user story'leri çıkarır. |
| **Neo** | 👨‍💻 Coder | Kod yazar, bug çözer, uygulama geliştirir. |
| **Hephaestus**| 🏛️ Architect | Yazılım mimarisini ve teknolojileri belirler. |
| **Vinci** | 🎨 Tasarımcı | UI/UX kararlarını verir, görünümü tasarlar. |
| **Pythia** | 🔮 Data Scientist| Veri yapıları ve veritabanı şemalarını kurar. |
| **Hermes** | 🚀 DevOps | Dağıtım (deployment) ve sunucu işlerine bakar. |
| **Argus** | 🛡️ Güvenlik | Risk analizi ve kalite kontrol (QA) yapar. |
| **Lyra** | 📣 Pazarlama | Ürün pazarlama ve SEO stratejileri geliştirir. |
| **Scribe** | ✍️ Yazar | Dokümantasyon ve iletişim metinlerini hazırlar. |

---

## 🚀 Kurulum (Installation)

Sistemi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin.

### Gereksinimler
*   **Node.js** (v18 veya üzeri)
*   **Python** (v3.10 veya üzeri)
*   **Git**

### Adım 1: Projeyi Klonlayın
```bash
git clone https://github.com/kullaniciadi/Some-OS.git
cd Some-OS
```

### Adım 2: Backend Kurulumu
```bash
cd backend
python -m venv venv
# Windows için:
.\venv\Scripts\activate
# Mac/Linux için:
# source venv/bin/activate

pip install -r requirements.txt
```

### Adım 2.5: API Anahtarlarını Ayarlama 🔑
Projenin çalışması için Google Gemini API anahtarına ihtiyacınız vardır.

1. `backend` klasörü içindeki `.env.example` dosyasının adını `.env` olarak değiştirin.
2. Bu dosyayı bir metin editörü ile açın.
3. `GOOGLE_API_KEY=` kısmına kendi Gemini API anahtarınızı yapıştırın.

Örnek `.env` içeriği:
```env
GOOGLE_API_KEY=AIzaSy...SizinAnahtariniz...
```
*Not: API anahtarlarınızı asla GitHub'a yüklemeyin! `.gitignore` dosyası `.env` dosyasını gizler.*

### Adım 3: Frontend Kurulumu
```bash
cd ../frontend
npm install
```

---

## ▶️ Nasıl Çalıştırılır?

### Kolay Yöntem (Önerilen)
**Windows:** Ana dizindeki `start_some_os.bat` dosyasına çift tıklayın.
**Mac/Linux:** Terminalde ana dizine gidin ve şu komutu çalıştırın:
```bash
chmod +x start_some_os.sh
./start_some_os.sh
```
Bu scriptler hem backend'i hem frontend'i otomatik başlatacaktır.

### Manuel Yöntem
İki ayrı terminal açın:

**Terminal 1 (Backend):**
```bash
cd backend
.\venv\Scripts\activate
uvicorn main:app --reload --port 8000
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

---

## 🖥️ Özellikler

### 1. Entegre Terminal
Sistem, komutlarınızı doğrudan işleyebilen görsel bir terminal arayüzüne sahiptir. Sadece sohbet etmekle kalmaz, sistem komutlarını da simüle eder.

### 2. Browser (Tarayıcı) Modülü
Ajanlar, gerekli durumlarda web araması yapabilir ve sonuçları size entegre bir tarayıcı penceresinde veya özet olarak sunabilir.

### 3. Dinamik Hafıza
Oracle, projenizin neresinde kaldığınızı hatırlar. Bilgisayarı kapatıp açsanız bile "Nerede kalmıştık?" dediğinizde kaldığınız yerden devam eder.

---

## 🤝 Katkıda Bulunma
Bu proje açık kaynaklıdır (Open Source). Pull Request'lerinizi bekliyoruz!

---

*Some@OS v1.1 - The Future of Work.*
