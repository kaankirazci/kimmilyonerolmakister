var soruHavuzu = {
    kolay: [
    { soru: "Türkiye'nin başkenti hangisidir?", siklar: ["İstanbul", "Bursa", "Ankara", "Konya"], dogru: 2 },
    { soru: "İstiklal Marşı'mızın şairi kimdir?", siklar: ["Ziya Gökalp", "Namık Kemal", "M. Akif Ersoy", "Yahya Kemal"], dogru: 2 },
    { soru: "Cumhuriyet hangi yılda ilan edilmiştir?", siklar: ["1920", "1923", "1919", "1924"], dogru: 1 },
    { soru: "Dünyanın en yüksek dağı hangisidir?", siklar: ["Ağrı Dağı", "Everest", "K2", "Alpler"], dogru: 1 },
    { soru: "Hangi gezegen 'Kızıl Gezegen' olarak bilinir?", siklar: ["Venüs", "Mars", "Jüpiter", "Satürn"], dogru: 1 },
    { soru: "Mona Lisa tablosu kime aittir?", siklar: ["Picasso", "Dali", "Da Vinci", "Van Gogh"], dogru: 2 },
    { soru: "Hangi meyve 'C vitamini' deposu olarak bilinir?", siklar: ["Muz", "Elma", "Portakal", "Karpuz"], dogru: 2 },
    { soru: "Geceleri gökyüzünde en parlak görünen doğal uydu hangisidir?", siklar: ["Güneş", "Mars", "Ay", "Venüs"], dogru: 2 },
    { soru: "Türkiye'nin komşusu olan ve başkenti Atina olan ülke hangisidir?", siklar: ["Bulgaristan", "Yunanistan", "Gürcistan", "Ermenistan"], dogru: 1 },
    { soru: "Tavşanlar en çok hangi sebzeyi yemesiyle bilinir?", siklar: ["Pırasa", "Lahana", "Havuç", "Ispanak"], dogru: 2 },
    { soru: "Karagöz ve Hacivat hangi oyun türüne aittir?", siklar: ["Tiyatro", "Gölge Oyunu", "Sinema", "Opera"], dogru: 1 },
    { soru: "Müslümanların kutsal kitabı hangisidir?", siklar: ["İncil", "Tevrat", "Zebur", "Kur'an-ı Kerim"], dogru: 3 },
    { soru: "Damlaya damlaya ne olur?", siklar: ["Sel olur", "Göl olur", "Su olur", "Buz olur"], dogru: 1 },
    { soru: "Hangi organımız kanı vücuda pompalamakla görevlidir?", siklar: ["Akciğer", "Karaciğer", "Kalp", "Böbrek"], dogru: 2 },
    { soru: "Yılın ilk ayı aşağıdakilerden hangisidir?", siklar: ["Aralık", "Ocak", "Şubat", "Mart"], dogru: 1 },
    { soru: "Sarı ve mavi renkler karıştırıldığında hangi renk elde edilir?", siklar: ["Yeşil", "Turuncu", "Mor", "Kahverengi"], dogru: 0 },
    { soru: "Arıların ürettiği tatlı ve şifalı yiyecek hangisidir?", siklar: ["Reçel", "Pekmez", "Bal", "Çikolata"], dogru: 2 },
    { soru: "Sütten yapılan ve kemikleri güçlendiren beyaz renkli içecek hangisidir?", siklar: ["Ayran", "Süt", "Kefir", "Meyve Suyu"], dogru: 1 },
    { soru: "Gülün dikeni, yılanın nesi meşhurdur?", siklar: ["Zehri", "Ayağı", "Kulağı", "Kanadı"], dogru: 0 },
    { soru: "Pusulanın renkli ucu her zaman hangi yönü gösterir?", siklar: ["Doğu", "Batı", "Kuzey", "Güney"], dogru: 2 },
    { soru: "Futbol maçlarında kural dışı hareketlerde hakem hangi renk kartı kullanır?", siklar: ["Mavi", "Yeşil", "Sarı", "Beyaz"], dogru: 2 },
    { soru: "Hangisi göçmen bir kuş türüdür?", siklar: ["Serçe", "Güvercin", "Leylek", "Karga"], dogru: 2 },
    { soru: "Üç tarafı denizlerle çevrili kara parçalarına ne ad verilir?", siklar: ["Ada", "Yarımada", "Kıta", "Körfez"], dogru: 1 },
    { soru: "Sıfırın altındaki derecelerde su hangi hale geçer?", siklar: ["Gaz", "Sıvı", "Buhar", "Katı (Buz)"], dogru: 3 },
    { soru: "İngilizce'de 'Kırmızı' hangi kelimeyle ifade edilir?", siklar: ["Blue", "Red", "Green", "Yellow"], dogru: 1 },
    { soru: "Hangisi bir kış mevsimi ayıdır?", siklar: ["Haziran", "Eylül", "Ocak", "Nisan"], dogru: 2 },  
    { soru: "Türkiye'nin en kalabalık şehri hangisidir?", siklar: ["Ankara", "İzmir", "İstanbul", "Bursa"], dogru: 2 },
    { soru: "Osmanlı Devleti'nin kurucusu kimdir?", siklar: ["Osman Bey", "Orhan Bey", "I. Murad", "Ertuğrul Gazi"], dogru: 0 },
    { soru: "Güneş'e en yakın gezegen hangisidir?", siklar: ["Venüs", "Dünya", "Merkür", "Mars"], dogru: 2 },
    { soru: "Türkiye'nin en büyük gölü hangisidir?", siklar: ["Tuz Gölü", "Van Gölü", "Eğirdir Gölü", "Beyşehir Gölü"], dogru: 1 },
    { soru: "Hangisi Marmara Bölgesi'ndedir?", siklar: ["Konya", "Edirne", "Antalya", "Trabzon"], dogru: 1 },
    { soru: "Futbolda bir takım sahada kaç oyuncuyla mücadele eder?", siklar: ["10", "11", "12", "9"], dogru: 1 },
    { soru: "Mıknatıs hangi metali çekmez?", siklar: ["Demir", "Nikel", "Bakır", "Kobalt"], dogru: 2 },
    { soru: "Gökkuşağında kaç renk vardır?", siklar: ["5", "6", "7", "8"], dogru: 2 },
    { soru: "Alanya Kalesi hangi ilimizdedir?", siklar: ["Muğla", "Mersin", "Antalya", "Aydın"], dogru: 2 }
],
    orta: [
    { soru: "Arka planda çalan 'Geri Dön' şarkısı kime aittir?", siklar: ["Ajda Pekkan", "Sezen Aksu", "Sertab Erener", "Nilüfer"], dogru: 1, sesli: true, dosya: "sezen.mp3" },
    { soru: "Anadolu'nun kapılarını Türklere açan savaş hangisidir?", siklar: ["Pasinler", "Dandanakan", "Malazgirt", "Kösedağ"], dogru: 2 },
    { soru: "Asya ve Avrupa kıtalarını birbirine bağlayan boğazlardan biri hangisidir?", siklar: ["Cebeli Tarık", "Süveyş Kanalı", "Çanakkale Boğazı", "Panama Kanalı"], dogru: 2 },
    { soru: "Türk tarihinin en ünlü mimarı, 'Koca Sinan' olarak bilinen kişi kimdir?", siklar: ["Mimar Hayrettin", "Mimar Kasım", "Mimar Sinan", "Mimar Vedat"], dogru: 2 },
    { soru: "Periyodik tabloda 'Au' simgesi ile gösterilen element hangisidir?", siklar: ["Gümüş", "Bakır", "Altın", "Demir"], dogru: 2 },
    { soru: "Fatih Sultan Mehmet'in İstanbul'u fethettiği tarih hangisidir?", siklar: ["1071", "1299", "1453", "1517"], dogru: 2 },
    { soru: "Türkiye'nin en güneyinde yer alan ve Akdeniz'e kıyısı olan ilimiz hangisidir?", siklar: ["Antalya", "Mersin", "Hatay", "Adana"], dogru: 2 },
    { soru: "Osmanlı Devleti'nin ilk başkenti aşağıdakilerden hangisidir?", siklar: ["Söğüt", "Bursa", "Edirne", "İstanbul"], dogru: 0 },
    { soru: "Hangi dağ sırası Türkiye'nin Akdeniz kıyılarına paralel olarak uzanır?", siklar: ["Kaçkarlar", "Toroslar", "Ilgaz Dağları", "Yıldız Dağları"], dogru: 1 },
    { soru: "Milli Mücadele döneminde Batı Cephesi Komutanlığı yapan devlet adamı kimdir?", siklar: ["İsmet İnönü", "Fevzi Çakmak", "Kazım Karabekir", "Refet Bele"], dogru: 0 },
    { soru: "Yeryüzündeki depremlerin ve yanardağların çoğunun toplandığı Pasifik bölgesine ne ad verilir?", siklar: ["Sessiz Bölge", "Ateş Çemberi", "Magma Hattı", "Fay Çukuru"], dogru: 1 },
    { soru: "Osmanlı Devleti'nde ilk altın parayı bastıran padişah kimdir?", siklar: ["Osman Bey", "Fatih Sultan Mehmet", "Kanuni Sultan Süleyman", "Yavuz Sultan Selim"], dogru: 1 },
    { soru: "Dünyanın en uzun kıyı şeridine sahip ülkesi hangisidir?", siklar: ["Rusya", "ABD", "Kanada", "Avustralya"], dogru: 2 },
    { soru: "Tarihte parayı ilk bulan ve ticarette kullanan Anadolu uygarlığı hangisidir?", siklar: ["Frigler", "Lidyalılar", "Urartular", "Hititler"], dogru: 1 },
    { soru: "Ülkemizde çay tarımının neredeyse tamamının yapıldığı Doğu Karadeniz ili hangisidir?", siklar: ["Trabzon", "Artvin", "Giresun", "Rize"], dogru: 3 },
    { soru: "Uçakların uçuş yüksekliğini ölçen alete ne ad verilir?", siklar: ["Barometre", "Altimetre", "Termometre", "Pusula"], dogru: 1 },
    { soru: "Hangisi 'Yedi Harika'dan biri olan Keops Piramidi'nin bulunduğu ülkedir?", siklar: ["Yunanistan", "Türkiye", "Mısır", "Ürdün"], dogru: 2 },
    { soru: "Atatürk'ün 'Ordular, ilk hedefiniz Akdeniz'dir. İleri!' emrini verdiği savaş hangisidir?", siklar: ["Sakarya Meydan Muharebesi", "Büyük Taarruz", "I. İnönü", "Çanakkale"], dogru: 1 },
    { soru: "Dünyanın en geniş ormanları olan 'Amazon Ormanları' hangi kıtadadır?", siklar: ["Afrika", "Asya", "Güney Amerika", "Avustralya"], dogru: 2 },
    { soru: "Osmanlı Devleti'nde padişahın mührünü taşıyan ve bugünkü Başbakan'a denk gelen kişi kimdir?", siklar: ["Nişancı", "Defterdar", "Sadrazam", "Kazasker"], dogru: 2 },
    { soru: "Arka planda çalan Bülent Gökçe'nin hangi parçasıdır?", siklar: ["Yalnız Kurt", "Sokak Kadını", "Merhaba", "Titresin Ellerin"], dogru: 1, sesli: true, dosya: "bulent.mp3" },
    { soru: "Kan grupları arasında 'Genel Alıcı' olarak bilinen grup hangisidir?", siklar: ["A Rh+", "B Rh-", "0 Rh+", "AB Rh+"], dogru: 3 },
    { soru: "Hangi ülke 'Yükselen Güneşin Ülkesi' olarak adlandırılır?", siklar: ["Japonya", "Çin", "Güney Kore", "Tayland"], dogru: 0 },
    { soru: "Nobel Ödülleri hangi ülkede verilmektedir?", siklar: ["ABD", "Fransa", "İsveç", "Almanya"], dogru: 2 },
    { soru: "Yüzölçümü bakımından Türkiye'nin en büyük ili hangisidir?", siklar: ["Konya", "Ankara", "Sivas", "Erzurum"], dogru: 0 },
    { soru: "Sütçü İmam hangi ilimizin kurtuluş simgesidir?", siklar: ["Gaziantep", "Şanlıurfa", "K.Maraş", "Adana"], dogru: 2 },
    { soru: "Türkiye'nin en yüksek noktası hangisidir?", siklar: ["Süphan Dağı", "Erciyes Dağı", "Ağrı Dağı", "Kaçkar Dağı"], dogru: 2 },
    { soru: "Osmanlı'da 'Lale Devri' hangi padişah dönemindedir?", siklar: ["III. Ahmed", "IV. Murad", "I. Mahmud", "II. Abdülhamid"], dogru: 0 },
    { soru: "Fatih Sultan Mehmet İstanbul'u kaç yaşında fethetti?", siklar: ["19", "21", "23", "25"], dogru: 1 },
    { soru: "Türkiye'nin en uzun akarsuyu hangisidir?", siklar: ["Dicle", "Fırat", "Kızılırmak", "Sakarya"], dogru: 2 },
    { soru: "Lozan Barış Antlaşması hangi yıl imzalanmıştır?", siklar: ["1921", "1922", "1923", "1924"], dogru: 2 },
    { soru: "Piri Reis'in ünlü dünya haritası hangi padişaha sunulmuştur?", siklar: ["Fatih", "Yavuz", "Kanuni", "II. Selim"], dogru: 1 },
    { soru: "Arka planda çalan Müslüm Gürses'in hangi parçasıdır", siklar: ["Sigara", "Gülpembe", "Okul Yolunda", "Ayrılsak Ölürüz Biz"], dogru: 0, sesli: true, dosya: "muslum.mp3" },
    { soru: "Hangisi Türkiye'nin komşusu değildir?", siklar: ["Gürcistan", "Irak", "Mısır", "Bulgaristan"], dogru: 2 },
    { soru: "Ekvator çizgisi hangi kıtadan geçmez?", siklar: ["Afrika", "Güney Amerika", "Asya", "Avrupa"], dogru: 3 }
],
    zor: [
    { soru: "Seyit Onbaşı'nın kaldırdığı mermi kaç kilodur?", siklar: ["150", "215", "276", "320"], dogru: 2 },
    { soru: "Orhun Kitabeleri hangi ülke sınırlarındadır?", siklar: ["Türkiye", "Moğolistan", "Özbekistan", "Kazakistan"], dogru: 1 },
    { soru: "Arka planda çalan 'Vicdansızlar' şarkısı kime aittir?", siklar: ["Ahmet Kaya", "Bülent Ersoy", "Sinan Özen", "İzzet Yıldızhan"], dogru: 2, sesli: true, dosya: "sinan.mp3" },
    { soru: "1932 yılında kabul edilen 'Ezanın Türkçe okunması' uygulaması hangi yıl aslına döndürülmüştür?", siklar: ["1945", "1950", "1954", "1960"], dogru: 1 },
    { soru: "Galaksi (Gökada) kümeleri arasındaki uzaklığı ölçmekte kullanılan birim hangisidir?", siklar: ["Işık Yılı", "Kilometre", "Parsek", "Astronomik Birim"], dogru: 2 },
    { soru: "Dünyanın en büyük adası hangisidir?", siklar: ["İzlanda", "Madagaskar", "Grönland", "Küba"], dogru: 2 },
    { soru: "Aspirin'in hammaddesi olan ağaç hangisidir?", siklar: ["Çam", "Meşe", "Söğüt", "Gürgen"], dogru: 2 },
    { soru: "Türklerin kullandığı ilk takvim hangisidir?", siklar: ["Hicri Takvim", "Rumi Takvim", "Miladi Takvim", "12 Hayvanlı Türk Takvimi"], dogru: 3 },
    { soru: "Kuzey Kutup Noktası'na ulaşan ilk insan kimdir?", siklar: ["Robert Peary", "Roald Amundsen", "Christopher Columbus", "Vasco da Gama"], dogru: 0 },
    { soru: "Hangi antlaşma ile Osmanlı Devleti, Avrupa devleti sayılmıştır?", siklar: ["Mondros", "Paris Antlaşması", "Berlin Antlaşması", "Uşi Antlaşması"], dogru: 1 },
    { soru: "Dünyanın en uzun kara sınırı hangi iki ülke arasındadır?", siklar: ["Rusya - Çin", "ABD - Kanada", "Brezilya - Arjantin", "Hindistan - Pakistan"], dogru: 1 },
    { soru: "İnsan vücudundaki en küçük kemik hangisidir?", siklar: ["Kaval Kemiği", "Üzengi Kemiği", "Kürek Kemiği", "Pazı Kemiği"], dogru: 1 },
    { soru: "Türk tarihinin ilk anayasası hangisidir?", siklar: ["Teşkilat-ı Esasiye", "Kanun-i Esasi", "1924", "1961"], dogru: 1 },
    { soru: "Atatürk'ün öz adı nedir?", siklar: ["Mustafa", "Kamâl", "Kemal", "Gazi"], dogru: 1 },
    { soru: "Dünyanın en derin noktası Mariana Çukuru hangi okyanustadır?", siklar: ["Hint", "Büyük Okyanus", "Atlas", "Arktik"], dogru: 1 },
    { soru: "Orhun Kitabeleri'ni ilk okuyan Danimarkalı dilbilimci kimdir?", siklar: ["William Thomsen", "Stradivarius", "Radloff", "Vambery"], dogru: 0 },
    { soru: "Türkiye'nin en kuzey noktası olan İnceburun hangi ilimizdedir?", siklar: ["Artvin", "Sinop", "Kırklareli", "Zonguldak"], dogru: 1 },
    { soru: "Divan-ı Lügati't-Türk adlı eserin yazarı kimdir?", siklar: ["Edip Ahmet", "Yusuf Has Hacib", "Kaşgarlı Mahmud", "Ahmet Yesevi"], dogru: 2 },
    { soru: "Hangi boğaz Asya ile Kuzey Amerika'yı birbirinden ayırır?", siklar: ["Cebeli Tarık", "Bering Boğazı", "Macellan Boğazı", "Malakka"], dogru: 1 },
    { soru: "Osmanlı Devleti'nin ilk borç aldığı ülke hangisidir?", siklar: ["Fransa", "İngiltere", "Rusya", "Almanya"], dogru: 1 },
    { soru: "Dünyanın en küçük yüzölçümüne sahip ülkesi hangisidir?", siklar: ["Monako", "Vatikan", "Malta", "Lüksemburg"], dogru: 1 },
    { soru: "Mimar Sinan'ın 'Ustalık Eserim' dediği yapı hangisidir?", siklar: ["Süleymaniye", "Selimiye", "Şehzade Camii", "Sultanahmet"], dogru: 1 },
    { soru: "Mondros Ateşkes Antlaşması'ndan sonra Anadolu'da işgal edilen ilk Türk toprağı hangisidir?", siklar: ["İzmir", "Musul", "Hatay (Dörtyol)", "Antep"], dogru: 1 },
    { soru: "Afrika kıtasının en güney ucunda yer alan burun aşağıdakilerden hangisidir?", siklar: ["Ümit Burnu", "Hürmüz Burnu", "Macellan Burnu", "Cebeli Tarık"], dogru: 0 },
    { soru: "Osmanlı Devleti'nin imzaladığı son antlaşma aşağıdakilerden hangisidir?", siklar: ["Mondros", "Sevr Antlaşması", "Lozan Antlaşması", "Mondros"], dogru: 1 },
    { soru: "Yeryüzünde gelgit (medcezir) genliğinin en yüksek olduğu, Kanada'daki ünlü körfez hangisidir?", siklar: ["Fundy Körfezi", "Meksika Körfezi", "Pers Körfezi", "Manş Denizi"], dogru: 0 },
    { soru: "Osmanlı Devleti'nde 'Sultan-ı İklim-i Rum' (Anadolu Hatlarının Sultanı) unvanını alan padişah kimdir?", siklar: ["I. Murad", "Yıldırım Bayezid", "II. Murad", "Çelebi Mehmed"], dogru: 1 },
    { soru: "Avrupa ile Afrika kıtalarını birbirine bağlayan ve Atlas Okyanusu ile Akdeniz'i ayıran boğaz hangisidir?", siklar: ["Süveyş Kanalı", "Cebeli Tarık Boğazı", "Bostor Boğazı", "Babülmendep"], dogru: 1 },
    { soru: "Atatürk'ün kaleme aldığı, geometri terimlerini Türkçe'ye kazandıran kitabın adı nedir?", siklar: ["Nutuk", "Geometri", "Vatandaş İçin Medeni Bilgiler", "Cumalı Ordugahı"], dogru: 1 },
    { soru: "Dünyanın en yüksek debili akarsuyu olan ve okyanusa saniyede tonlarca su boşaltan nehir hangisidir?", siklar: ["Nil", "Amazon", "Mississippi", "Ganj"], dogru: 1 },
    { soru: "Fatih Sultan Mehmet'in 'Hocaların Hocası' olarak bildiği ve İstanbul'un manevi fatihi kabul edilen bilim insanı kimdir?", siklar: ["Ali Kuşçu", "Akşemseddin", "Piri Reis", "İbn-i Sina"], dogru: 1 },
    { soru: "Türkiye Cumhuriyeti'nin ilk Başbakanı aşağıdakilerden hangisidir?", siklar: ["Mustafa Kemal Atatürk", "İsmet İnönü", "Fethi Okyar", "Celal Bayar"], dogru: 1 },
    { soru: "Tarihte 'Demir Şansölye' olarak bilinen devlet adamı kimdir?", siklar: ["Hitler", "Bismarck", "Kaiser", "Adenauer"], dogru: 1 },
    { soru: "Türkiye'nin en doğusu ile batısı arasındaki zaman farkı kaç dakikadır?", siklar: ["64", "72", "76", "84"], dogru: 2 },
    { soru: "1789 Fransız İhtilali hangi kalenin basılmasıyla başlamıştır?", siklar: ["Bastille", "Versay", "Louvre", "Eiffel"], dogru: 0 }
]
};

var oduller = ["1.000 TL", "5.000 TL", "20.000 TL", "30.000 TL", "50.000 TL", "100.000 TL", "200.000 TL", "300.000 TL", "500.000 TL", "1.000.000 TL", "2.000.000 TL", "3.000.000 TL", "5.000.000 TL"];
var BARAJ_1 = 1; // 2. Soru (5.000 TL)
var BARAJ_2 = 6; // 7. Soru (200.000 TL)

var oyunSorulari = [];
var sira = 0;
var kalanSure = 0;
var zamanlayici;
var kilitli = false;

function oyunuGercektenBaslat() {
    document.getElementById("baslangic-ekrani").style.display = "none";
    document.getElementById("oyun-alani").style.display = "block";
    oyunuBaslat();
}

function oyunuBaslat() {
    soruHavuzu.kolay.sort(() => 0.5 - Math.random());
    soruHavuzu.orta.sort(() => 0.5 - Math.random());
    soruHavuzu.zor.sort(() => 0.5 - Math.random());

    oyunSorulari = [
        ...soruHavuzu.kolay.slice(0, 4),
        ...soruHavuzu.orta.slice(0, 5),
        ...soruHavuzu.zor.slice(0, 4)
    ];
    soruYukle();
}

function soruYukle() {
    if (sira >= oyunSorulari.length) { bitir(true); return; }

    kilitli = false;
    clearInterval(zamanlayici);
    var ses = document.getElementById("oyun-sesi");
    ses.pause(); ses.currentTime = 0;

    if (sira < 2) kalanSure = 15;
    else if (sira < 7) kalanSure = 45;
    else kalanSure = -1;

    if (kalanSure > 0) {
        document.getElementById("sure-kutu").innerHTML = kalanSure;
        zamanlayici = setInterval(() => {
            kalanSure--;
            document.getElementById("sure-kutu").innerHTML = kalanSure;
            if (kalanSure <= 0) { bitir(false); }
        }, 1000);
    } else {
        document.getElementById("sure-kutu").innerHTML = "∞";
    }

    var mSoru = oyunSorulari[sira];
    document.getElementById("soru-metni").innerHTML = mSoru.soru;
    document.getElementById("odul-metni").innerHTML = "Hedef: " + oduller[sira];

    if (mSoru.sesli) {
        ses.src = mSoru.dosya;
        ses.play().catch(e => console.log("Ses oynatılamadı."));
    }

    for (var i = 0; i < 4; i++) {
        var b = document.getElementById("btn-" + i);
        b.innerHTML = "<strong>" + String.fromCharCode(65+i) + ":</strong> " + mSoru.siklar[i];
        b.className = "sik-btn"; b.style.visibility = "visible";
    }
}

function cevapla(secilen) {
    if (kilitli) return;
    kilitli = true;
    clearInterval(zamanlayici);
    document.getElementById("oyun-sesi").pause();

    var b = document.getElementById("btn-" + secilen);
    var dIdx = oyunSorulari[sira].dogru;
    b.classList.add("bekleme");

    setTimeout(() => {
        if (secilen == dIdx) {
            b.classList.replace("bekleme", "dogru");
            setTimeout(() => { sira++; soruYukle(); }, 1000);
        } else {
            b.classList.replace("bekleme", "yanlis");
            document.getElementById("btn-" + dIdx).classList.add("dogru");
            setTimeout(() => bitir(false), 2000);
        }
    }, 1500);
}

function rehberAc() { document.getElementById("rehber-modal").style.display = "block"; }

function cekil() {
    // Eğer henüz ilk sorudaysa çekilemez veya 0 TL ile biter
    if (sira === 0) {
        alert("Henüz hiç ödül kazanmadınız!");
        return;
    }

    // Oyuncunun çekilmek istediğinden emin olalım
    var onay = confirm("Yarışmadan çekilmek istediğinize emin misiniz? Kazancınız: " + oduller[sira - 1]);
    
    if (onay) {
        clearInterval(zamanlayici);
        document.getElementById("oyun-sesi").pause();
        
        // Oyun alanını kapat, sonuç ekranını aç
        document.getElementById("ana-ekran").style.display = "none";
        document.getElementById("sonuc-ekrani").style.display = "block";
        
        // Mesajı ve ödülü güncelle
        document.getElementById("mesaj").innerHTML = "YARIŞMADAN ÇEKİLDİNİZ";
        document.getElementById("toplam-odul").innerHTML = oduller[sira - 1] + " KAZANDINIZ";
    }
}

function jokerTelefon(isim) {
    document.getElementById("rehber-modal").style.display = "none";
    document.getElementById("j-telefon").disabled = true;
    var dHarf = String.fromCharCode(65 + oyunSorulari[sira].dogru);
    var yanilma = Math.random() > 0.3; // %70 doğru bilir
    var cevap = yanilma ? "Kesinlikle " + dHarf : "Sanırım " + String.fromCharCode(65 + (Math.random()*4|0));
    alert(isim + ": 'Bence cevap " + cevap + ".'");
}

function bitir(win) {
    clearInterval(zamanlayici);
    document.getElementById("ana-ekran").style.display = "none";
    document.getElementById("sonuc-ekrani").style.display = "block";
    document.getElementById("oyun-sesi").pause();

    if (win) {
        document.getElementById("mesaj").innerHTML = "MİLYONERSİNİZ!";
        document.getElementById("toplam-odul").innerHTML = "5.000.000 TL";
    } else {
        var p = "0 TL";
        var son = sira - 1;
        if (son >= BARAJ_2) p = oduller[BARAJ_2];
        else if (son >= BARAJ_1) p = oduller[BARAJ_1];
        document.getElementById("mesaj").innerHTML = "ELENDİNİZ";
        document.getElementById("toplam-odul").innerHTML = "Kazanılan İkramiye: " + p;
    }
}

function jokerElliElli() {
    var d = oyunSorulari[sira].dogru;
    var iArr = [0,1,2,3].filter(x => x !== d).sort(() => 0.5 - Math.random());
    document.getElementById("btn-" + iArr[0]).style.visibility = "hidden";
    document.getElementById("btn-" + iArr[1]).style.visibility = "hidden";
    document.getElementById("j-50").disabled = true;
}

function jokerSeyirci() {
    alert("Seyirci %80 oranında " + String.fromCharCode(65 + oyunSorulari[sira].dogru) + " diyor.");
    document.getElementById("j-seyirci").disabled = true;
}