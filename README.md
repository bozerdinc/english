# English Learning Hub — Şarkışla Anadolu İmam Hatip Lisesi

## İlk kurulum (GitHub Pages)
1. ZIP'i açın. GitHub'da bir depo açın.
2. ZIP içindeki dosyaları deponun kök dizinine (index.html ile aynı seviyeye) yükleyin.
3. Depoda Settings > Pages bölümüne gidin. Deploy from a branch seçin; main / (root) seçip kaydedin.
4. GitHub Pages tarafından verilen bağlantıyı açın. Siteden öğrencilere gönderebilirsiniz.

Sunucuya, hesap açmaya, ücretli API'ye ya da Node/Python kurulumuna gerek yoktur. Yükleme için güncel Chrome, Edge, Firefox veya Safari önerilir; XLSX içe aktarma tarayıcının ZIP sıkıştırmasını açma desteğine bağlıdır.

## Öğretmen (v4.0)
- Öğretmen alanında sınıf seçin, ardından quiz kapsamındaki üniteleri onay kutularıyla işaretleyin. Tümünü seç ve Temizle düğmeleri vardır. Hem hedefler hem seçenekler işaretli ünitelerden alınır. Üniteler arasında aynı İngilizce kelime ve tür tekrarlanmaz.
- Varsayılan 20 EN→TR, 20 TR→EN ve 10 EN→EN tanım sorusu, 4 seçenek, A kitapçığıdır. Soru sayısı ve tür filtresi ayarlanabilir.
- Seçenekler hedefle aynı türdedir. Dar ünite/tür havuzu 4 farklı seçenek veya istenen sayıda hedef sağlamıyorsa sistem uyarır; karışık tür eklemez.
- Quiz önizlemesinde yeşil seçenek doğru cevaptır. Değiştir düğmesi ile benzersiz başka bir hedef seçilebilir.
- PDF düzeni: Otomatik (kompakt, yeterli olduğunda 1, standart 50 soruda 2 A4 sayfa), İki sayfa (çift taraflı yazdırma), Büyük puntolu (gerektiğinde daha çok sayfa). Quiz PDF indir, cevap anahtarı PDF veya her ikisini birlikte indirin. PDF doğrudan üretilir, tarayıcı yazdırma ayarlarından etkilenmez. PDF okuyucusunda A4, gerçek boyut / %100 ve çift taraflı uzun kenardan çevir seçenekleriyle yazdırabilirsiniz. Cevap anahtarı ayrı sayfadır.
- Öğretmen paneli herkese açıktır; bu, statik GitHub Pages uygulamasıdır. Gerçek sınavı öğrencilerle aynı bağlantıda önceden paylaşmayın. Quiz üretildiği anda tarayıcı belleğindedir, sunucuya gitmez.

## Yeni kelime veya sınıf ekleme
1. kelimeler.xlsx dosyasındaki başlıkları koruyun. Yeni satırlar ekleyin. Her satırda sınıf (9–12), pozitif ünite numarası, İngilizce, Tür, Türkçe zorunlu; İngilizce Tanım isteğe bağlı (yalnız tanımı olan kelimeler tanım sorularında yer alır).
2. Türler: n (isim), adj (sıfat), v (fiil), adv (zarf), phr (ifade), idm (kalıp ifade). Türkçe alternatif karşılıkları noktalı virgülle ayırın.
3. Örnek Cümle isteğe bağlıdır; cümle boşluğu için hedefin yerine tam olarak üç alt çizgi (___) yazın. Cümlesi olmayan kelimelerde harf tamamlama ve Türkçe ipucu kullanılır.
4. Öğretmen panelinde Excel yükle düğmesini kullanarak güncellenen tam listeyi içe aktarın (yalnız bu cihazda). Yayımlamak için Yayın verisini indir düğmesine basın ve deponun data.js dosyasını indirdiğiniz dosya ile değiştirin. Güncel Excel dosyasını kelimeler.xlsx olarak da değiştirin. data.json, ilk veri setinin okunabilir kopyasıdır; uygulamanın kullandığı yayımlama dosyası data.js'dir.
5. Doğru sınıf ve ünitelerin listelendiğini doğrulayın. Statik dosyalar değişince sw.js içindeki CACHE sürümünü artırabilirsiniz.
6. Orijinal liste düğmesi tarayıcıdaki geçici Excel yüklemesini kaldırır ve sitede yayımlanan data.js verisini kullanır.

## Öğrenci
Kartları çevir, kelimeyi dinle, test çöz, yaz, eşleştir, boşluk doldur veya önceki yanlışlarını tekrar et. İstatistiklerin kaydolması için aynı çalışma oturumunda en az 60 saniye aktif kullanım ve 5 yanıt/kart değerlendirmesi gerekir. 25 saniyeden uzun işlem yapılmadığında aktif süre durur; sayfa arka plandayken süre sayılmaz. Eşik öncesi sayfadan ayrılırsa oturum ilerlemesi kaydolmaz. Başarı için doğru cevaplar kullanılır. Bir kelimenin öğrenilmiş sayılması için en az 3 doğru test yanıtına, en az 2 ayrı güne ve son yanıtın doğru olmasına ihtiyaç vardır. Zor kelimeler daha sık, iyi bilinenler 1/3/7/15/30 gün aralıklarla tekrar listesine gelir.

İlerlemem bölümünden JSON yedeklemesi alınabilir. Veri yalnızca cihazın yerel tarayıcı depolamasında kalır. Tarayıcı depolaması silinirse ya da cihaz değişirse yedek yüklemek gerekir. İsim, numara ve üyelik istenmez. Seslendirme cihazdaki İngilizce sese bağlıdır. HTTPS üzerinden ilk çevrimiçi açılıştan sonra tarayıcı destekliyorsa site çevrimdışı çalışır ve ana ekrana eklenebilir.

## Kaynak ve kapsam
9. sınıf ders kitabından sağlanan Theme 1 (50), Theme 2 (47), Theme 3 (42), Theme 4 (50), Theme 5 (46), Theme 6 (49), Theme 7 (50), Theme 8 (50) = 384 madde. Önceki 139 madde korunmuştur. Yeni PDF, üçüncü ünitenin son bölümünden başladığı için tekrar eden eski satırlar eklenmemiştir. Kaynakta sweet (n) olarak yazılmıştır, tanımının işaret ettiği sıfat anlamı için adj olarak düzeltilmiştir. Kaynakta "get dress" ifadesi standart İngilizce kullanımına göre "get dressed" yapılmış; tanımı da düzeltilmiştir. Türkçe karşılıklar bağlama göre hazırlanmıştır. İngilizce tanımlarda birkaç küçük yazım/dilbilgisi düzeltmesi yapılmıştır. Kaynaktaki milliyet ifadelerinin adj. ve n. etiketleri korunmuştur. Örnek cümleler çalışma amacıyla yeni yazılmıştır; her madde için örnek bulunmayabilir.

## Dosyalar
index.html, style.css, engine.js (quiz kuralları), app.js (arayüz ve çalışma), xlsx.js (Excel okuyucu), quiz-pdf.js (çevrimdışı PDF motoru), pdf-fonts.js (PDF için gömülü DejaVu yazı tipleri), FONT-LICENSE.txt, data.js (yayın verisi), kelimeler.xlsx, data.json, manifest.webmanifest, sw.js ve ikonlar.

## v1 kullanıcısı için güncelleme
Eski ZIP dosyanızın yerine yeni ZIP içindeki tüm dosyaları yükleyin. Adres ve localStorage anahtarları değişmediği için aynı alan adındaki çalışma istatistikleri korunur. Daha önce Excel ile özel liste yüklediyseniz bu liste korunur; yeni 2.251 kelimelik yayımlanan listeyi kullanmak için Öğretmen > Orijinal liste düğmesine basın.


## v4 — gözden geçirilmiş kelime veri tabanı

| Sınıf | Ünite | Kelime kaydı | İngilizce tanım | Cümle boşluğu |
|---|---:|---:|---:|---:|
| 9 | 8 | 384 | 384 | 373 |
| 10 | 8 | 348 | 348 | 348 |
| 11 | 10 | 1519 | 1519 | 1519 |
| Toplam | 26 | 2251 | 2251 | 2240 |

10. ve 11. sınıf bütün kayıtları için İngilizce tanım, Türkçe karşılık, sözcük türü ve üç alt çizgiyle işaretlenmiş hedef kelime içeren örnek cümle bulunur. 10. sınıf taranmış kitap sözlüğünün OCR metni düzeltilmiş, Türkçe karşılıklar ve örnekler düzenlenmiştir. 11. sınıfın 10 kaynak listesindeki sözcüklerin bağlama uygun tanımları ve örnekleri yazılmış; yanlış veya birden fazla türü birleştiren kayıtlar düzeltilmiş, eş anlamlı birleşik başlıklar ayrı maddelere ayrılmıştır. Kaynaktaki Memorial kaydı ayrıca geri eklenmiştir. Aynı İngilizce kelimenin farklı ünitelerdeki farklı anlamları (ör. decline, fire, respect, hand, cold) kendi bağlamında ele alınmıştır. Sözcüğün kaynakta geçen anlamı esas alınır; tüm sözlük anlamları verilmez. Bazı kaynak deyimler standart İngilizce biçimine dönüştürülmüştür.

Kartın arka yüzünde ve soru geribildiriminde tamamlanmış örnek cümle gösterilir. Boşluk doldurma etkinliğinde 10. ve 11. sınıflardaki her kayıt için anlamlı bir cümle bulunur. Excel'deki Örnek Cümle sütununda hedef kelimenin yerinde ___ vardır. Yeni tanımlar ve cümleler eğitim amaçlı hazırlanmıştır; gerçek sınavdan önce öğretmen önizlemesinde çok anlamlı ifadeler ve benzer şıklar kontrol edilmelidir.

GitHub Pages güncellemesi: ZIP'i çıkarıp tüm dosyaları mevcut deponun kök dizinine yükleyin ve eski dosyaların üzerine yazın. Yayın tamamlanınca aynı site adresini yenileyin. Özel Excel listesi varsa Öğretmen > Orijinal liste ile yeni veriye geçin. Aynı tarayıcıdaki çalışma istatistikleri korunur; yazımı veya türü düzeltilen kayıtlar için eski puan yeni anahtara bir kez kopyalanır. Ayrılan yeni eş anlamlı kayıtlarda önceki skor yalnızca ilk karşılığa aktarılır. Tarayıcı verilerini temizlemeyin. 12. sınıf ileride Excel yoluyla eklenebilir.

## V5 — Sesli ve erişilebilir çalışma
Ana sayfadaki “Sesli İngilizce” veya “Sesli çalışma” bağlantısını açın. Doğrudan adres: `sesli/`. Ana sayfanın mevcut özellikleri korunur. 9, 10 ve 11. sınıfların yayımlanmış 2.251 kelimesi ve 26 ünitenin her biri için 15 yeni kelime birlikteliği (390 collocation) kullanılır. Ünite filtreleri, iki dilli ses, kartlar, dinleme testi, arama, sıralı dinleme, yüksek kontrast, yazı boyutu ve ses ayarları vardır. Sesler cihazın Web Speech API sesleridir; Türkçe ve İngilizce ses paketleri/çevrimiçi erişim gerekebilir. Ses dosyası gömülü değildir. Tercihler ve erişilebilir alandaki dinleme/test kayıtları yerel tarayıcıda ayrı tutulur. Bu klasörü mevcut GitHub Pages deposunun köküne mevcut dosyalarla birlikte yükleyin. 

## V6 — A/B/C/D kitapçıkları ve ZipGrade
Öğretmen panelinde varsayılan "A / B / C / D" seçeneği tek bir soru havuzundan dört kitapçık oluşturur. Her soru ve dört seçenek tüm kitapçıklarda aynıdır. Her soru türü kendi bölümünde kalır; bölüm içindeki sıralama ve şıklar değişir. En az dört sorulu bölümlerde aynı soru dört kitapçıkta dört farklı numarada yer alır; daha küçük bölümlerde bu matematiksel olarak mümkün değildir. Her sorunun doğru cevap harfi A, B, C ve D kitapçıklarında farklıdır. Yalnızca A seçeneği de korunmuştur.

Kitapçık önizlemesinden ayrı PDF/anahtar, "Tüm kitapçıklar" bölümünden dört kitapçığı tek PDF'te ve ortak cevap anahtarını indirebilirsiniz. Çift taraflı yazdırmak için PDF düzenini "İki sayfa" seçin; soru metinleri çok uzunsa daha fazla sayfa gerekebilir. "Değiştir" tüm kitapçıklardaki aynı soruyu günceller; eski çıktıları tekrar indirin.

ZipGrade CSV, seçili kitapçıkların anahtarlarını aynı dosyada içerir. Varsayılan 2 yanlış 1 doğruyu götürür (50 soruda doğru +2, yanlış -1, boş 0); yanlış cezası kapatılabilir. ZipGrade'de uygun kitapçık alanlarına sahip ve soru sayısına uygun cevap formu seçin; Edit Answer Keys → Import/Export Keys → Import All Keys from CSV yoluyla içe aktarın. İçe aktarma mevcut anahtarları değiştirir. En fazla 100 soruluk ZipGrade CSV desteklenir. Format kaynağı: https://support.zipgrade.com/hc/en-us/articles/37271000797453-CSV-Answer-Key-Import-File-Requirements-and-Options
