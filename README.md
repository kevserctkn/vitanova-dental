# VitaNova Dental

Web Tasarımının Temelleri güz finali için Türkçe ve İngilizce akıllı diş kliniği projesi. Kurgusal bir kliniktir.

## Tasarım kaynağı

Lokomax — [Dental Clinic Website](https://lokomax.com/lokomax-dental-clinic-website/) · [Figma, 04 Final UI](https://www.figma.com/design/O6F7w8OGgivZFEY3IwXpz9/Dental-Clinic-Preview?node-id=2-5&p=f)

## Yerel önizleme

index.html dosyasını tarayıcıda açın. Derleme gerekmez. HTML, CSS ve JavaScript kullanılır.

## Sayfalar

Ana sayfa, hekimler, hizmetler, iletişim ve 404 sayfaları Türkçe ve İngilizce hazırlanmıştır. Dil tercihi bağlantılarda korunur. İletişim formu yalnızca tarayıcıda doğrulanır. Hekimler kurgusaldır. Portreler OpenAI ImageGen ile üretilmiştir.

## Ana sayfa güncellemesi
Ana görsel OpenAI ImageGen ile üretildi. Randevu penceresi yalnızca tarih ve saat önizlemesi sunar. Veri göndermez.

Muayene odası görseli de OpenAI ImageGen ile üretildi. Ana sayfadaki klinik ve hekim bölümleri Lokomax referansından uyarlandı.

## Yayın

- [GitHub Pages yayın adresi](https://kevserctkn.github.io/vitanova-dental/)
- [Kaynak kodu](https://github.com/kevserctkn/vitanova-dental)

GitHub Pages için main dalının kök dizini kullanılır. Proje taşınırsa site haritası, robots.txt, 404 sayfasındaki taban yolu ve HTML paylaşım adresleri birlikte güncellenmelidir.

## Çalıştırma ve kontrol

Projeyi indirin ve klasöründe `python -m http.server 8000` çalıştırın. Tarayıcıda http://localhost:8000/ adresini açın. Python gerektirmeyen doğrudan dosya önizlemesi de desteklenir.

390, 768 ve 1440 pikselde menüyü, dil tercihini, hekim bağlantılarını ve form hata mesajlarını kontrol edin. Galeride ok tuşlarını, randevu penceresinde Esc tuşunu deneyin. Hareket azaltma tercihi açıkken giriş animasyonları devre dışı kalır.
