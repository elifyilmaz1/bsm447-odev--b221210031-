# 🌌 GalaxyExplorer

GalaxyExplorer, Star Wars evrenindeki gezegenleri keşfetmek için geliştirilmiş React Native ve Expo tabanlı bir mobil uygulamadır.

Uygulama, SWAPI (Star Wars API) üzerinden gezegen verilerini çalışma anında alır. Kullanıcılar gezegenleri listeleyebilir, arayabilir, detaylarını inceleyebilir ve kaydedebilir.

## ✨ Özellikler

- **Gezegen Listesi:** Star Wars evrenindeki gezegenleri listeleme.
- **Arama:** Gezegen adına göre büyük/küçük harfe duyarsız arama.
- **Arama Geçmişi:** Son 5 aramayı saklama ve yeniden kullanma.
- **Sıralama:** Gezegenleri A-Z ve Z-A sıralama.
- **Sayfalama:** Daha fazla gezegen yükleme.
- **Gezegen Detayları:** İklim, nüfus, arazi yapısı, çap, yerçekimi ve diğer bilgileri görüntüleme.
- **Kaydedilen Gezegenler:** Gezegenleri kaydetme ve kayıtlardan çıkarma.
- **Kalıcı Veri Saklama:** Kaydedilen gezegenleri ve tema tercihini cihazda saklama.
- **Gece/Gündüz Modu:** Açık ve koyu tema arasında geçiş.

## 🛠️ Kullanılan Teknolojiler

- React Native
- Expo
- JavaScript
- React Navigation
- SWAPI
- AsyncStorage
- React Native Safe Area Context
- Expo Vector Icons

## 🌐 API

Gezegen verileri çalışma anında aşağıdaki API üzerinden alınır:

[Star Wars API – Planets](https://swapi.dev/api/planets/)

## 📱 Uygulama Ekranları

1. Gezegenler ekranı
2. Gezegen detay ekranı
3. Kaydedilen gezegenler ekranı

## 🚀 Kurulum

Projeyi bilgisayarınıza klonlayın:

```bash
git clone REPOSITORY_URL
```

Proje klasörüne girin:

```bash
cd GalaxyExplorer
```

Bağımlılıkları yükleyin:

```bash
npm install
```

Uygulamayı başlatın:

```bash
npx expo start
```

## 💾 Veri Saklama

AsyncStorage kullanılarak kaydedilen gezegenler, arama geçmişi ve tema tercihi cihazda saklanır.

## 📦 Android APK

Android için EAS Build kullanılarak APK oluşturulmuştur. APK, Android cihazlara yüklenerek kullanılabilir.

## 👩‍💻 Proje Hakkında

GalaxyExplorer, mobil uygulama geliştirme dersi kapsamında geliştirilen bir Star Wars gezegen ansiklopedisidir.