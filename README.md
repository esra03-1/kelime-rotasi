# Kelime Rotası

İngilizce kelimelerini biriktir, örnek cümlelerle pekiştir ve mini testlerle tekrar et. Kelime Rotası, İngilizceye yeni başlayanlar için Türkçe arayüzlü bir kişisel kelime defteri.

**[Canlı uygulamayı dene](https://esra03-1.github.io/kelime-rotasi/)** · [Mobil görünümü incele](#mobil-görünüm)

React · Vite · JavaScript · CSS · LocalStorage

<img src="docs/ekran-goruntusu.jpg" alt="Kelime Rotası uygulamasının masaüstündeki Kelime Defteri ekranı" width="720">

*TNC Group Yapay Zekâ Mesleki Gelişim eğitimi · 3. hafta projesi · Esra Gögebakan*

## Özellikler

| Bölüm | Neler yapabilirsin? |
| --- | --- |
| **Kelime Defteri** | İngilizce kelime, Türkçe anlam ve örnek cümle ekle. Kayıtlarını ara, düzenle veya onaylayarak sil. |
| **Mini Test** | Anlamı hatırlamaya çalış, ardından cevabı açıp **Bildim** veya **Tekrar et** seçeneğini işaretle. Tur sonunda sonuçlarını gör. |
| **Tarayıcıda kayıt** | Kelimelerin ve tekrar durumların aynı tarayıcıda kalır. Sayfayı yenilediğinde defterine kaldığın yerden devam edebilirsin. |

### Mobil görünüm

<img src="docs/mobil-gorunum.jpg" alt="Kelime Rotası uygulamasının telefondaki Kelime Defteri ekranı" width="320">

## Yerelde çalıştırma

Node.js 24.12 veya üzeri:

```sh
npm install
npm run dev
```

Terminalde gösterilen yerel adresi açın. Kontrol ve derleme:

```sh
npm run lint
npm test
npm run build
npm run preview
```

Üretim çıktısı `dist/` klasörüdür. Vite `base: './'` ayarı GitHub Pages alt yolunu destekler. `main` dalındaki GitHub Actions akışı temiz kurulum, lint, test ve derleme sonrası `dist` çıktısını Pages'e yayınlar. Depoda `node_modules`, `dist`, `.env`, yerel ayarlar ve erişim anahtarları tutulmaz.

## Teknolojiler ve veri modeli

React, Vite, JavaScript, HTML, sade CSS ve LocalStorage. Harici API, kullanıcı hesabı veya sunucu gerekmez. Formlar, bileşenler, `useState`, `useEffect`, koşullu görünüm ve `map` ile liste oluşturma kullanılmıştır. Uygulama çalışma sırasında dış servise veri göndermez.

```js
{
  id: "benzersiz-uuid",
  ingilizce: "learn",
  turkce: "öğrenmek",
  ornekCumle: "We learn something new together.",
  durum: "Yeni" // Yeni | Bildim | Tekrar et
}
```

LocalStorage anahtarı: `kelime-rotasi.kelimeler.v1`. Kayıtlar başlangıçta doğrulanarak okunur. Bozuk JSON veya erişim engelinde boş ekran yerine uyarı gösterilir; yalnızca okumak eski kaydı değiştirmez. Sonraki kullanıcı değişikliği yeni listeyi kaydeder. Yazma engeli/kota hatasında değişiklik bellekte kalır ve kalıcı kaydedilmediği açıkça belirtilir. Veriler cihazlar veya farklı site adresleri arasında eşitlenmez; tarayıcı verileri temizlenirse silinir.

## Yapay zekâ desteği

- **ChatGPT** ile proje konusu ve kapsam planlandı.
- **Esra Gögebakan** React + Vite şablonunu oluşturdu ve projeyi VS Code’da açtı.
- **OpenAI Codex** bileşenleri ve CSS’i hazırladı, hataları düzeltti, testleri yürüttü ve dokümantasyonla yayın akışını hazırladı. İşlemler Codex masaüstü sohbetinde, aynı proje klasöründe yürütüldü.

İstem örnekleri

> “Kelime ve anlam zorunlu olsun. Girişlerin başı ve sonundaki boşlukları temizle.”

> “Kullanıcı ‘Anlamı Göster’e basınca Türkçe anlam ve varsa örnek cümle açılsın.”

İlk istemin sonucu, boş ve tekrar eden kelimeler girilerek denendi. İkinci istemin sonucu, mini testte anlamın başlangıçta gizli kaldığı ve düğmeyle açıldığı kontrol edilerek doğrulandı.

## Testler ve yayın

6 Aralık 2026 denetiminde lint, üretim derlemesi ve beş depolama testi başarılı oldu. Tarayıcıda kelime ekleme, düzenleme, onaylı silme, yenileme sonrası kayıtların korunması ve mini test akışı denendi. Mobil görünüm 320 ve 390 piksel tarayıcı genişliklerinde kontrol edildi. Yayın geçmişi [GitHub Actions](https://github.com/esra03-1/kelime-rotasi/actions) sayfasında görülebilir.

<details>
<summary>Tasarım kararları, dosya düzeni ve doğrulama ayrıntıları</summary>

### Amaç, ekranlar ve tasarım kararları

**Kelime Defteri:** İngilizce kelime, Türkçe anlam ve isteğe bağlı örnek cümle eklenir. Boşluklar temizlenir, boş kayıt ve büyük/küçük harf farkıyla yinelenen kelimeler engellenir. Kelimeler aranabilir, düzenlenebilir ve onay verilerek silinebilir. Veri yoksa yönlendirici boş durum gösterilir.

**Mini Test:** Kelimeler kayıt sırasıyla birer birer gösterilir. Anlam başlangıçta gizlidir; “Anlamı Göster” sonrası “Bildim” veya “Tekrar et” seçilir. Cevap kelimenin durumunu günceller. Tur sonunda toplam ve iki cevap türünün sayıları gösterilir; yeni tur başlatılabilir. Bölümden ayrılmak veya yenilemek mevcut turu sıfırlar; kelimeler ve kaydedilmiş durumlar korunur.

Sade yeşil tonları ve kartlar, dikkat dağıtmadan öğrenmeye odaklanmak için seçildi. Etiketli alanlar, klavye odakları, ekran okuyucu duyuruları, klavye odağını içinde tutan yerel silme diyaloğu ve mobilde tek sütun kullanılır. Başlangıçta örnek veri yüklenmez. Ekran görüntülerindeki örnekler gerçek formdan girilmiştir.

### Dosya düzeni

- `src/App.jsx`: bölümler, kelime listesi, silme onayı ve ortak durum.
- `src/KelimeFormu.jsx`: ekleme/düzenleme ve giriş doğrulama.
- `src/MiniTest.jsx`: kartlar, cevaplar ve tur özeti.
- `src/depo.js`: güvenli LocalStorage okuma/yazma.
- `src/App.css`, `src/index.css`: duyarlı tasarım ve temel stiller.
- `tests/depo.test.js`: kayıt, bozuk veri, erişim ve kota hataları.
- `.github/workflows/yayinla.yml`: kontrol ve üretim yayını.

### Doğrulama ve yönerge eşlemesi

6 Aralık 2026 yerel kontrolleri:

- Lint ve üretim derlemesi başarılı.
- Beş depolama testi geçti: boş başlangıç, kelime/durum yazıp okuma, bozuk JSON/şema, okuma engeli, yazma kotası.
- Tarayıcı: boş defter ve test, yalnızca boşluk girişi, kırpma, harf duyarsız tekrar engeli, düzenleme, silmeyi iptal/onaylama, yenilemede kayıt ve durumların korunması.
- Mini test: önce gizli anlam, anlam ve örneği açma, iki cevap türü, sıradaki kart, 3 kelimede 2 Bildim / 1 Tekrar et özeti, yeniden başlatma.
- Mobil: 320 × 740 ve 390 × 844 görünüm ayarları; dikey kaydırma çubuğu sonrası kullanılabilir/içerik genişlikleri sırasıyla 305/305 ve 375/375 px, yatay taşma yok. Son denetimde 320 px görünümde saptanan sabit gövde minimum genişliği kaldırıldı.
- Gerçek tarayıcıya depolama hatası enjekte edilmedi; bu yollar otomatik testlerde kontrol edildi. Fiziksel telefonda test yapılmadı.

PDF yönergesindeki teknoloji seçimi React + Vite; asistan kullanımı ChatGPT ve Codex; ortam VS Code proje klasörü ve sade CSS; planlama ekranlar/veri modeli; geliştirme kaynak kod ve testler; dokümantasyon README ve ekran görüntüleri ile karşılanır. Public depo ve canlı yayın son teslim notuyla doğrulanır. PDF'deki örnekler ilham kaynağı olarak ele alındı. `code --list-extensions` çıktısında VS Code için `anthropic.claude-code` ve `saoudrizwan.claude-dev` (Cline) yapay zekâ eklentileri kurulu görüldü; bu projede bu eklentilerden işlem yürütülmedi.

### Son teslim denetimi — 6 Aralık 2026

Önceki tamamlanma raporu kanıt olarak alınmadan, PDF yönergesinin üç sayfası yeniden incelendi. Public GitHub deposu ayrı `tmp/teslim-denetimi` klasörüne temiz klonlandı. Windows, Node.js 24.12.0 ve npm 11.6.2 ortamında README'deki `npm install` uygulandı; kurulum başarılı, güvenlik açığı sayısı 0 ve kilit dosyası değişmeden kaldı. `npm run lint`, `npm test` (5/5) ve `npm run build` başarılı oldu. `npm run dev` ayrı portta açılarak GitHub Pages üretim sürümünden bağımsız sınandı.

Chromium tabanlı uygulama içi tarayıcıda her iki ortamda boş/tekrarlı giriş, kırpma, ekleme, düzenleme, silmeden vazgeçme ve onaylama, yenilemede kelime/durum kalıcılığı, önce gizli anlam, örnek cümle, Bildim/Tekrar et, tur özeti ve yeniden başlatma yeniden doğrulandı. Normal kullanımdaki konsol hata listeleri boştu. Geçici denetim kayıtları üretim adresinin bu tarayıcıdaki defterinden kaldırıldı; önceki kayıt korundu. Ekran görüntüleri düzeltilmiş uygulamadan, örnekler gerçek formdan girilerek yenilendi.

GitHub oturumu kapalı tarayıcıda depo `Public` olarak görüntülendi; README görseli gerçek piksel boyutlarıyla yüklendi. Üretim JavaScript, CSS ve simge adresleri HTTP 200 döndü. Teslim commit'i ile `github-pages` deployment SHA'sı son yayın sonrasında karşılaştırılır; güncel yayın kaydı [Actions](https://github.com/esra03-1/kelime-rotasi/actions) sayfasındadır.

</details>

## Ödev teslimi

Teslim formunda [herkese açık GitHub deposunu](https://github.com/esra03-1/kelime-rotasi) ve [canlı uygulamayı](https://esra03-1.github.io/kelime-rotasi/) paylaş. Uygulama GitHub Pages üzerinde yayınlanır. Masaüstü ve mobil ekran görüntülerindeki örnek kelimeler gerçek uygulama formundan girilmiştir.

<details>
<summary>Teslim formu için proje açıklaması</summary>

Kelime Rotası, İngilizce öğrenmeye yeni başlayanların kendi kelime defterini oluşturup mini testlerle tekrar yapmasını sağlayan Türkçe arayüzlü bir web uygulamasıdır. React, Vite ve sade CSS ile geliştirilmiştir; kelimeler ve tekrar durumları LocalStorage ile tarayıcıda saklanır. Planlama, geliştirme ve doğrulama aşamalarında ChatGPT ve OpenAI Codex desteğinden yararlanılmıştır.

</details>
