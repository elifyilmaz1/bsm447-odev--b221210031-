# 🌌 GalaxyExplorer

GalaxyExplorer, Star Wars evrenindeki gezegenleri keşfetmek için geliştirilmiş React Native ve Expo tabanlı bir mobil uygulamadır.

Uygulama, SWAPI (Star Wars API) üzerinden gezegen verilerini çalışma anında alır. Kullanıcılar gezegenleri listeleyebilir, arayabilir, detaylarını inceleyebilir ve istedikleri gezegenleri kaydedebilir.

## 📋 Proje Bilgileri

- **Ders:** BSM447 – Mobil Uygulama Geliştirme
- **Öğrenci Numarası:** B221210031
- **Proje:** K24 – Star Wars Ansiklopedisi
- **Varyant:** b – Gezegenler (Planets)
- **Ek Kural:** Son 5 aramanın saklanması ve tekrar kullanılabilmesi
- **Platform:** Android / iOS

## ✨ Özellikler

- **Gezegen Listesi:** Star Wars evrenindeki gezegenleri API üzerinden listeleme.
- **Arama:** Gezegen adına göre büyük/küçük harfe duyarsız arama.
- **Arama Geçmişi:** Son 5 aramayı saklama ve arama geçmişindeki kelimeleri tekrar kullanabilme.
- **Sıralama:** Gezegenleri A-Z ve Z-A şeklinde sıralama.
- **Sayfalama:** Her seferinde 10 gezegen gösterme ve Daha Fazla özelliğiyle yeni kayıtları yükleme.
- **Gezegen Detayları:** İklim, nüfus, arazi yapısı, çap, yerçekimi, dönme süresi, yörünge süresi ve yüzey suyu bilgilerini görüntüleme.
- **Kaydedilen Gezegenler:** Gezegenleri kaydetme ve kaydedilenlerden çıkarma.
- **Kalıcı Veri Saklama:** Kaydedilen gezegenleri, arama geçmişini ve tema tercihini cihazda saklama.
- **Gece/Gündüz Modu:** Açık ve koyu tema arasında geçiş yapabilme.
- **Bilinmeyen Veriler:** API'den gelen `unknown` ve `n/a` değerlerini "Bilinmiyor" olarak gösterme.

## 🛠️ Kullanılan Teknolojiler

- React Native
- Expo
- JavaScript
- React Navigation
- React Navigation Stack
- React Navigation Bottom Tabs
- SWAPI (Star Wars API)
- AsyncStorage
- React Native Safe Area Context
- Expo Vector Icons

## 🌐 Kullanılan API

Gezegen verileri uygulama çalışırken aşağıdaki API üzerinden alınmaktadır:

[Star Wars API – Planets](https://swapi.dev/api/planets/)

## 📱 Uygulama Ekranları

### 1. Gezegenler Ekranı

Gezegenlerin listelendiği, arama yapılabildiği, arama geçmişinin görüntülenebildiği ve sıralama işlemlerinin gerçekleştirilebildiği ekrandır.

![Gezegenler Ekranı](screenshots/planets.png)

### 2. Gezegen Detay Ekranı

Seçilen gezegenin özelliklerinin görüntülendiği ve gezegenin kaydedilebildiği ekrandır.

![Gezegen Detay Ekranı](screenshots/planet-detail.png)

### 3. Kaydedilen Gezegenler Ekranı

Kullanıcının kaydettiği gezegenlerin listelendiği ve kayıtlarını yönetebildiği ekrandır.

![Kaydedilen Gezegenler Ekranı](screenshots/saved-planets.png)

## 🧭 Uygulama Navigasyonu

Uygulamada React Navigation kullanılmıştır.

- Bottom Tab Navigation ile Gezegenler ve Kaydedilenler ekranları arasında geçiş yapılır.
- Stack Navigation ile seçilen gezegenin detay ekranına gidilir.
- Seçilen gezegenin bilgileri navigation parametreleri aracılığıyla detay ekranına aktarılır.

## 💾 Veri Saklama

Uygulamada kalıcı veri saklama işlemleri AsyncStorage kullanılarak gerçekleştirilmiştir.

Cihazda saklanan veriler:

- Kaydedilen gezegenler
- Son 5 arama
- Kullanıcının tema tercihi

Bu sayede uygulama kapatılıp yeniden açıldığında kaydedilen bilgiler korunur.

## 🚀 Kurulum

Projeyi GitHub üzerinden bilgisayarınıza klonlayın:

```bash
git clone GITHUB_REPOSITORY_URL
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

Windows PowerShell üzerinde npm komutları çalıştırılamazsa `npm.cmd` ve `npx.cmd` komutları kullanılabilir.

## 📦 Android APK

Uygulamanın Android sürümü EAS Build kullanılarak APK formatında oluşturulmuştur.

[Android APK – EAS Build](https://expo.dev/accounts/elifyilmaz/projects/GalaxyExplorer/builds/6040cb23-0802-4219-8785-4a7401b06abb)
  
## 🎬 Uygulama Tanıtım Videosu

Uygulamanın temel özelliklerini ve üç ana ekranını gösteren tanıtım videosu:

**[Tanıtım Videosunu İzle](VIDEO_BAGLANTISI)**

## 👩‍💻 Proje Hakkında

GalaxyExplorer, BSM447 Mobil Uygulama Geliştirme dersi kapsamında geliştirilen bir Star Wars gezegen ansiklopedisidir.

Proje kapsamında React Native ve Expo kullanılarak API entegrasyonu, ekranlar arası navigasyon, arama, sayfalama ve cihazda kalıcı veri saklama işlemleri uygulanmıştır.