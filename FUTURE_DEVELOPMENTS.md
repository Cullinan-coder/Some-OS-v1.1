# Gelecek Geliştirmeler ve Devam Etme Kılavuzu

## 📌 Şu Anki Durum (Save State)
**Tarih:** 24.01.2026
**Son Faz:** 4.75 - "Chief of Staff" Modeli Tamamlandı.
**Sistem Durumu:** STABLE

Sistem şu an "Akıllı Konsey" modundadır. Lider (Oracle), kullanıcıyla röportaj yapar, konseye danışır (recursive loop) ve kullanıcıya nihai bir yol haritası sunar. Tüm ajanlar Markdown formatında teknik raporlar üretmektedir.

---

## 🚀 Nasıl Devam Edeceğiz? (Ritüel)
Bilgisayarı yeni açtığınızda kaldığınız yerden devam etmek için şu adımları izleyin:

1.  **Terminali Açın** ve proje klasörüne gidin (`cd some_os`).
2.  **Başlatma Komutunu Verin:**
    ```powershell
    .\start_some_os.bat
    ```
3.  **Açılan Pencereleri Kontrol Edin:**
    *   Bir pencerede Backend (Uvicorn) çalışacak.
    *   Bir pencerede Frontend (Vite) çalışacak.
    *   Tarayıcı otomatik açılacak.

4.  **Lideri Uyandırın:**
    Lider hafızasını backend tarafında tutar ama arayüz sıfırlanmış olabilir. Ona şunu diyerek hatırlatın:
    > "Nerede kalmıştık? En son [Projeniz] üzerinde çalışıyorduk."

---

## 🛠️ Gelecek Yol Haritası (ToDo)
Bu dosyayı bir sonraki geliştirmelerde "Görev Listesi" olarak kullanacağız.

### 1. Kısa Vadeli Hedefler (Faz 5 - The Hands)
- [ ] **Dosya Sistemi Erişimi:** Ajanların (özellikle Neo ve Scribe) gerçek dosya oluşturabilmesi.
    - *Şu an:* Sadece chat'te kod yazıyorlar.
    - *Hedef:* "index.html oluştur" dediğimizde klasörde dosya belirmesi.
- [ ] **Proje Durum Çubuğu (UI):** Liderin o an ne yaptığını (Röportaj? Analiz? Kodlama?) gösteren bir "Progress Bar".

### 2. Orta Vadeli Hedefler
- [ ] **Sesli Komut:** Lider'e mikrofonla emir verme.
- [ ] **Vector Database:** Lider'in eski projeleri hatırlaması için uzun süreli hafıza (Pinecone/Chroma).
- [ ] **GitHub Entegrasyonu:** Neo'nun yazdığı kodu direkt GitHub'a pushlaması.

---

## 🧠 Son Çalışma Özeti
*   **Sorun:** Ajanlar düzensiz ve yetkisiz konuşuyordu.
*   **Çözüm:** `personas.py` güncellendi. "Chief of Staff" protokolü eklendi.
*   **Sorun:** Sistem kapanınca her şey gidiyordu.
*   **Çözüm:** Frontend logları tek bir state'te toplandı. Backend zaten session tutuyor.
*   **Sorun:** Format çirkindi.
*   **Çözüm:** Strict Markdown kuralları ve Frontend CSS güncellemesi yapıldı.
