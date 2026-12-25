# Bölüm 7: Döviz Takip

```powershell
npm install
npm run dev
```

Merkez Bankası'nın günlük kurlarını gösteren ve girilen tutarı TL'ye çeviren bir uygulama. Kurlar bilgi amaçlıdır, alım satım için kullanılmaz. Çalışması için internet bağlantısı gerekir.

Merkez Bankası verisi tarayıcıdan doğrudan okunamadığı için istekler Vite'ın geliştirme sunucusu üzerinden geçer (`vite.config.js`). Bu yüzden uygulama `npm run build` çıktısıyla tek başına çalışmaz.

Kur verisinin kaynağı Türkiye Cumhuriyet Merkez Bankası'dır. Merkez Bankası, sitesindeki bilgilerin ticari amaçla kullanılmasını yazılı iznine bağlıyor; uygulamayı yayımlamadan önce sitedeki kullanım şartlarını okuyun.
