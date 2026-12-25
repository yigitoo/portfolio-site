import type { Slug } from "./projects";

export type Tile = {
  src: string;
  /** Büyütülünce altında görünen kısa ad. alt ekran okuyucunun duyduğu tam tariftir. */
  title: string;
  alt: string;
  width: number; height: number;
  /** Kenarına kadar yazı ya da çizim taşıyan görsel: panoda kaymaz, kırpılmaz */
  whole?: boolean;
};
/** public/moodboard/<slug>/ içindeki konsept görseller, gösterim sırasıyla. İlki projenin kapağıdır (dik alanlar için bkz. app/projeler). */
export const moodboards: Record<Slug, Tile[]> = {
  leash: [
    { src: "/moodboard/leash/1-yuruyus-seti.webp", title: "Yürüyüş seti", alt: "Leash yürüyüş seti: patlıcan moru yürüyüş defteri, turuncu kartvizitler, örgü tasma ipi, iki künye, döngü desenli boyun tasması, keçe top, bandana ve katlanır yürüyüş haritası", width: 2400, height: 1600, whole: true },
    { src: "/moodboard/leash/6-foto-bandana.webp", title: "Bandana", alt: "Park bankında Leash logolu turuncu köpek bandanası, mürdüm tasma ipi, tasma, su kabı ve tenis topu", width: 1536, height: 1024 },
    { src: "/moodboard/leash/3-afis-yolu-kopegin-biliyor.webp", title: "Afiş", alt: "Leash afişi: turuncu zeminde beyaz örgü ipten yapılmış Leash işareti, noktası beyaz bir top, altında \"Yolu köpeğin biliyor.\" yazısı", width: 1920, height: 2400, whole: true },
    { src: "/moodboard/leash/2-tasma-kunyesi.webp", title: "Tasma künyesi", alt: "Koyu tüylü bir köpeğin boynunda turuncu dokuma tasma ve üzerinde Leash işareti olan beyaz künye, yanda turuncu iplikli beyaz örgü tasma ipi", width: 2000, height: 2000 },
    { src: "/moodboard/leash/4-desen-tek-cizgi.webp", title: "Desen", alt: "Leash deseni: turuncu, patlıcan moru ve açık pembe şeritlerde Leash işaretinin kesintisiz tek çizgi halinde tekrarı, ortadaki çizgi noktayla bitiyor", width: 2000, height: 2000 },
    { src: "/moodboard/leash/7-foto-park.webp", title: "Bez çanta", alt: "Sabah ışığında park yolunda köpeğiyle yürüyen, omzunda Leash logolu turuncu bez çanta taşıyan biri, arkadan", width: 1122, height: 1402 },
    { src: "/moodboard/leash/5-isaret-yapisi.webp", title: "Logo yapısı", alt: "Leash işaretinin yapısı: açık pembe zeminde turuncu işaretin merkez çizgisi, düğüm noktaları ve kılavuzları, yanında ip kalınlığı 104, nokta çapı 120, genişlik 710, yükseklik 612 ölçüleri", width: 2400, height: 1350, whole: true },
  ],
  aie: [
    { src: "/moodboard/aie/6-foto-vapur.webp", title: "Sweatshirt", alt: "Vapurun ahşap bankında AIE logolu lacivert sweatshirt, ince belli bardakta çay, hilal kesimli pirinç jetonlar ve camgöbeği topuzlu oyun kolu", width: 2000, height: 1334 },
    { src: "/moodboard/aie/1-vapur-seti.webp", title: "Marka seti", alt: "Açık gri beton üzerinde AIE marka seti: lacivert bez çanta, camgöbeği defter, kurşun kalem, kartvizitler, vapur, martı ve hilal çıkartmaları, katlanmış afiş, ince belli bardakta çay ve oyun jetonları", width: 2160, height: 1440, whole: true },
    { src: "/moodboard/aie/3-afis-bir-oyun-daha.webp", title: "Afiş", alt: "AIE afişi: lacivert gecede büyük harflerle “Bir oyun daha, sonra vapur.” yazısı, camgöbeği hilal, çizgilerden kurulu İstanbul silueti, martılar ve pencereleri ışıklı bir vapur", width: 1800, height: 2250, whole: true },
    { src: "/moodboard/aie/2-cay-ve-jeton.webp", title: "Oyun jetonu", alt: "Gece masada ince belli bardakta çay, yanında jeton yığınına yaslanmış AIE logolu jeton; arkada bulanık İstanbul silueti, şehir ışıkları ve camgöbeği hilal", width: 1840, height: 1380 },
    { src: "/moodboard/aie/4-desen-istanbul.webp", title: "Desen", alt: "AIE desen sistemi: ortada logo, çevresinde hilal, martı, dalga, çay bardağı, simit, nazar boncuğu, jeton, yön tuşu, kubbe, kule ve vapur karoları", width: 2000, height: 2000 },
    { src: "/moodboard/aie/7-foto-iskele.webp", title: "İskele panosu", alt: "Mavi saatte İstanbul kıyısında ışıklı AIE panosu, arkada vapur, martılar ve hilal", width: 1599, height: 2000 },
    { src: "/moodboard/aie/5-isaret-yapisi.webp", title: "Logo yapısı", alt: "Camgöbeği zeminde AIE logosunun yapısı: kılavuz çizgileri ve çember üzerinde büyük logo, solda Average Istanbul Enjoyers yazısı ve “a, 180° dönünce e olur.” notu", width: 2400, height: 1350, whole: true },
  ],
  wbh: [
    { src: "/moodboard/wbh/1-masa-ustu.webp", title: "Etkinlik seti", alt: "Sarı zemin üzerinde We Bang Hard etkinlik malzemeleri: siyah defter, boyun askısı ve Atölye yaka kartı, biletler, rozetler, çıkartmalar, keçeli kalem ve katlanıp açılmış Radar afişi", width: 2160, height: 1440, whole: true },
    { src: "/moodboard/wbh/6-foto-merch.webp", title: "Bez çanta ve sweatshirt", alt: "Güneş alan beton zeminde WBH logolu sarı bez çanta, siyah sweatshirt, sarı yaka ipi ve noktalı rozet", width: 1536, height: 1024 },
    { src: "/moodboard/wbh/3-afis.webp", title: "Afiş", alt: "“Neler pişiyor bakalım!” yazılı sarı We Bang Hard afişi: siyah tavada çizgi roman patlaması biçiminde sahanda yumurta", width: 1920, height: 2400, whole: true },
    { src: "/moodboard/wbh/4-desen.webp", title: "Desen", alt: "We Bang Hard grafik sistemi: sarı, siyah, turuncu ve krem karelerde WBH harfleri, noktalı dokular, ışınlar, patlamalar ve sahanda yumurta", width: 2160, height: 2160 },
    { src: "/moodboard/wbh/2-megafon.webp", title: "Megafon", alt: "Siyah noktalı krem fon önünde WBH logolu sarı megafon; ağzından Soru, Atölye ve Radar biletlerinden oluşan bir şerit çıkıyor, önünde iki rozet duruyor", width: 2000, height: 1500 },
    { src: "/moodboard/wbh/7-foto-bulusma.webp", title: "Buluşma", alt: "Tuğla duvarda asılı sarı WBH afişine bakan, arkadan görünen topluluk üyeleri", width: 1122, height: 1402 },
    { src: "/moodboard/wbh/5-logo-yapisi.webp", title: "Logo yapısı", alt: "WBH logosunun yapım çizimi: siyah zeminde kılavuz çizgileri ve harf ölçüleri, sağda logonun sarı, krem ve noktalı zeminlerdeki kullanımları", width: 2400, height: 1350, whole: true },
  ],
  axion: [
    { src: "/moodboard/axion/6-foto-calisma.webp", title: "Çalışma defteri", alt: "Axion simgeli mavi defter, geometri kartları, gönye, pergel, lacivert kalem ve pirinç dişliler", width: 2000, height: 1334 },
    { src: "/moodboard/axion/1-calisma-masasi.webp", title: "Çalışma seti", alt: "Lacivert kesim matı üzerinde Axion çalışma seti: logolu mavi bez ciltli defter, haftalık plan, cevap kâğıdı, formül kartları, gönye, kalem, silgi ve dişliler", width: 2160, height: 1440, whole: true },
    { src: "/moodboard/axion/3-afis-cizgiyi-uzat.webp", title: "Afiş", alt: "Mavi zeminde “Çizgiyi uzat.” yazan Axion Learn afişi: logonun iki yan kenarı yukarı uzayıp x açısında kesişiyor, altta “LGS’ye planlı hazırlık.” yazıyor", width: 1920, height: 2400, whole: true },
    { src: "/moodboard/axion/2-olcekli-model.webp", title: "Logo modeli", alt: "Teknik resim kâğıdının üzerinde ayakta duran mavi Axion logosu modeli; önünde birbirine geçen çelik ve fildişi iki dişli, arkasında rulo çizim kâğıtları", width: 2000, height: 2000 },
    { src: "/moodboard/axion/4-desen-kesik.webp", title: "Desen", alt: "Mavi, lacivert ve fildişi karelerden oluşan Axion deseni: ortada logo, çevresinde ince kesiklerle bölünmüş tangram, küp, Pisagor kareleri, silindir, koni, dişli ve kaldıraç", width: 2000, height: 2000 },
    { src: "/moodboard/axion/7-foto-atolye.webp", title: "Atölye flaması", alt: "Mavi Axion flamasının önünde, atölye tezgâhında küçük bir robot kolu ayarlayan biri, arkadan", width: 1599, height: 2000 },
    { src: "/moodboard/axion/5-logo-yapisi.webp", title: "Logo yapısı", alt: "Axion logosunun kareli zeminde ölçülü teknik çizimi: genişlik 124,2, yükseklik 129,0, yan kenar açısı 14,2 derece; sağda mavi, lacivert ve fildişi zeminde logo kullanımları", width: 2400, height: 1350, whole: true },
  ],
  akis: [
    { src: "/moodboard/akis/1-kurdele.webp", title: "Kurdele", alt: "İki elin arasında gerilmiş, turuncudan mora dönen ve Akış işaretinin biçimini alan yarı saydam kurdele", width: 1600, height: 686 },
    { src: "/moodboard/akis/2-paylasim-tek-akis.webp", title: "Tek akış", alt: "Akış paylaşımı: koyu giysili, güneş gözlüklü bir kadının çevresini saran turuncudan mora kurdele, yanında “İçerik üreticileriyle iş birlikleri, tek bir akışta.” yazısı", width: 720, height: 900 },
    { src: "/moodboard/akis/3-paylasim-uyum.webp", title: "Uyum", alt: "Akış paylaşımı: siyah kapüşonlu bir erkek ve uyum kartı, üstte “Takipçi sayısı uyum değildir.” yazısı", width: 720, height: 900 },
    { src: "/moodboard/akis/4-paylasim-kariyer.webp", title: "Kariyer", alt: "Akış paylaşımı: elinde kamera tutan bir kadın ve arkasında kıvrılan kurdele, yanında “Kariyerinin her evresinde Akış seninle.” yazısı", width: 720, height: 900 },
    { src: "/moodboard/akis/5-eller.webp", title: "Eller", alt: "Turuncu ve pembe ışığın ortasında birbirine uzanan eller", width: 1448, height: 1086 },
    { src: "/moodboard/akis/6-birlikte.webp", title: "Birlikte", alt: "Gün batımında kollarını birbirine dolamış bir grup insan, aralarında dolaşan ince ışık çizgileri", width: 1536, height: 1024 },
    { src: "/moodboard/akis/7-logo-yapisi.webp", title: "Logo yapısı", alt: "Akış logosunun yapısı: kılavuz çizgileri üzerinde işaretin ve adın ölçüleri", width: 1368, height: 536 },
  ],
  sowat: [
    { src: "/moodboard/sowat/1-ekip.webp", title: "Ekip", alt: "Suyun kenarında kol kola oturan beş öğrenci, arkadan; karşılarında Özgürlük Heykeli ve New York silueti", width: 1633, height: 963 },
    { src: "/moodboard/sowat/2-afis.webp", title: "Afiş", alt: "soWAT afişi: gün batımında New York silueti üzerinde “Work and Travel yolculuğun, birlikte.” yazısı", width: 1200, height: 1500, whole: true },
    { src: "/moodboard/sowat/3-simge.webp", title: "Simge", alt: "Kırmızı zeminde lacivert soWAT simgesi: içinde yıldız olan beyaz O harfi", width: 1400, height: 1400 },
    { src: "/moodboard/sowat/4-desen.webp", title: "Desen", alt: "Lacivert, kırmızı ve beyaz karelerde yıldızlı O, yıldız ve çift şeritten oluşan soWAT deseni", width: 1500, height: 1500, whole: true },
    { src: "/moodboard/sowat/5-rozet.webp", title: "Rozet", alt: "Yuvarlak soWAT rozeti: çevresinde Work, Travel, Experience yazıları, ortasında yıldızlı SO ve kırmızı şeritler", width: 1600, height: 1200, whole: true },
    { src: "/moodboard/sowat/6-new-york.webp", title: "New York", alt: "Gün batımında ışıkları yanan New York silueti, gökyüzünde beyaz soWAT logosu", width: 1920, height: 1080, whole: true },
    { src: "/moodboard/sowat/7-logo-yapisi.webp", title: "Logo yapısı", alt: "Lacivert zeminde soWAT logosu, kılavuz çizgileri ve yıldızı ortalayan çember", width: 2400, height: 1350, whole: true },
  ],
  feasm: [
    { src: "/moodboard/feasm/6-foto-masa.webp", title: "Kâğıt çanta ve bardak", alt: "Pencere önündeki masada Feasm logolu kırmızı kâğıt çanta ve bardak, ısırık biçimli bardak altlıkları ve ısırılmış kurabiye", width: 2000, height: 1334 },
    { src: "/moodboard/feasm/1-masa-seti.webp", title: "Masa seti", alt: "Açık taş zemin üzerinde Feasm masa seti: buruşuk beyaz kese kâğıdı, köşesi ısırılmış kırmızı menü, ısırık kesimli kılıfıyla karton bardak, bardak altlıkları, ödül kartı, peçete ve tahta çatal", width: 2001, height: 1334, whole: true },
    { src: "/moodboard/feasm/3-afis-bir-isirikla.webp", title: "Afiş", alt: "Feasm afişi: ısırılmış dev kırmızı daire üzerinde beyaz harflerle “Bir ısırıkla başlar.” yazısı", width: 1800, height: 2250, whole: true },
    { src: "/moodboard/feasm/2-paket-servis.webp", title: "Paket servis", alt: "Kırmızı fon önünde Feasm paket servis ürünleri: ip saplı beyaz çanta, iki karton bardak, altlık yığını ve üzerinde “Menü burada.” yazan karekodlu masa kartı", width: 1840, height: 1380 },
    { src: "/moodboard/feasm/4-desen-isirik.webp", title: "Desen", alt: "Feasm deseni: kırmızı, pembe ve krem karelerde ısırılmış daire, simit biçimli tatlı, karpuz, hamburger, kalp, pizza, çatal, bardak ve logo", width: 2000, height: 2000 },
    { src: "/moodboard/feasm/7-foto-tabela.webp", title: "Tabela", alt: "Bir lokantanın cephesinde kenarı ısırılmış yuvarlak kırmızı Feasm tabelası, altında yemek yiyen iki kişi", width: 1599, height: 2000 },
    { src: "/moodboard/feasm/5-logo-yapisi.webp", title: "Logo yapısı", alt: "Feasm logosunun yapısı: kılavuz çizgileri üzerinde kırmızı logo ve m harfindeki ısırığı oluşturan üç dairenin yakın planı", width: 2240, height: 1260, whole: true },
  ],
  giot: [
    { src: "/moodboard/giot/6-foto-kirtasiye.webp", title: "Kırtasiye", alt: "Beton zeminde GIOT logolu beyaz dosya, siyah kartvizitler, siyah defter ve çapraz kesimli alçı blok", width: 2000, height: 1334 },
    { src: "/moodboard/giot/1-masa-ustu-seti.webp", title: "Kurumsal set", alt: "GIOT kurumsal seti: çapraz bir derzle ayrılan açık ve koyu beton üzerinde katlanmış afiş, siyah defter, antetli kâğıt, kartvizitler, rozetler, kurşun kalem, karton bardak ve askılı yaka kartı", width: 2160, height: 1440, whole: true },
    { src: "/moodboard/giot/3-afis-tek-cati.webp", title: "Afiş", alt: "GIOT afişi: dev G ve I harfleri çapraz kesim boyunca siyahla beyaz arasında yer değiştiriyor; üstte “Ürün ve tasarım stüdyosu”, altta “Tek çatı altında: oyun, uygulama, marka” yazıyor", width: 1840, height: 2300, whole: true },
    { src: "/moodboard/giot/2-meydan-tabelasi.webp", title: "Meydan tabelası", alt: "Beton panelli duvarın önünde, basamaklı kaide üzerinde duran siyah üç boyutlu GIOT harfleri; duvara düşen çapraz gölge logodaki kesimi sürdürüyor", width: 2000, height: 1500 },
    { src: "/moodboard/giot/4-desen-kesim.webp", title: "Desen", alt: "GIOT grafik sistemi: kesim açısına göre kurulan ızgarada çapraz şeritler, iç içe dikdörtgenler, büyütülmüş harf parçaları ve logo", width: 2200, height: 2200 },
    { src: "/moodboard/giot/7-foto-sergi.webp", title: "Sergi afişi", alt: "Yüksek beton bir sergi salonunda asılı dev GIOT afişi ve önünden geçen siyah paltolu biri", width: 1599, height: 2000 },
    { src: "/moodboard/giot/5-logo-yapisi.webp", title: "Logo yapısı", alt: "GIOT logosunun yapı çizimi: siyah zeminde kılavuz çizgileri, harf ölçüleri ve G ile I harflerini bölen 34,5 derecelik kesim; kesimin üstü kontur, altı dolu beyaz", width: 2400, height: 1350, whole: true },
  ],
  mentiqo: [
    { src: "/moodboard/mentiqo/6-foto-kitap.webp", title: "Kitap kapağı", alt: "Keten örtü üzerinde pastel geçişli Mentiqo kapaklı kitap, lila kurdele ayraç, kulaklık ve çay", width: 2000, height: 1334 },
    { src: "/moodboard/mentiqo/1-okuma-seti.webp", title: "Okuma seti", alt: "Mentiqo okuma seti: pastel geçişli kumaş ciltli okuma defteri, dev q harfli siyah kitap, çentikli ayraçlar, fikir kartları, harf rozetleri ve açık kitap desenli afişin üzerinde siyah kulaklık", width: 2400, height: 1600, whole: true },
    { src: "/moodboard/mentiqo/3-afis-kitabi-ac.webp", title: "Afiş", alt: "Mentiqo afişi: pastel sayfaları yelpaze gibi açılan kitabın ortasından inen siyah ayraç ve “Kitabı aç. İster oku, ister dinle.” yazısı", width: 1920, height: 2400, whole: true },
    { src: "/moodboard/mentiqo/2-yedi-kitap.webp", title: "Kitap sırtları", alt: "Rafta yan yana duran yedi kitabın sırtlarında harf harf tamamlanan Mentiqo logosu, yanında iki yatık kitabın üzerinde yanan siyah okuma lambası ve raftan sarkan ayraç", width: 2200, height: 1650 },
    { src: "/moodboard/mentiqo/4-desen-ayraclar.webp", title: "Desen", alt: "Mentiqo deseni: üst üste binen pastel ve siyah çentikli ayraçların üzerinde q ve o harfleri, metin satırları ve ses dalgaları", width: 2000, height: 2000 },
    { src: "/moodboard/mentiqo/7-foto-okuma.webp", title: "Okuma köşesi", alt: "Pastel Mentiqo afişinin önünde, lamba ışığında kulaklıkla kitap okuyan biri", width: 1599, height: 2000 },
    { src: "/moodboard/mentiqo/5-logo-yapisi.webp", title: "Logo yapısı", alt: "Mentiqo logo yapısı: hiza çizgileri üzerinde logo ve q harfinin kitap ayracı gibi kesilmiş ucunun büyütülmüş ayrıntısı", width: 2400, height: 1350, whole: true },
  ],
};
