let mesaj = `
    Migrosa hoşgeldiniz.
    Money Kartınız Var mı?
    1 - Evet
    2 - Hayır

`;
let sonuc = confirm(mesaj);

const urunler = [
  {
    urunIsmi: "Süt",
    fiyat: 15,
  },
  {
    urunIsmi: "Et",
    fiyat: 100,
  },
];

if (sonuc) {
  let isim = prompt("Adınızı Giriniz");
  let soyisim = prompt("Soyisminiz giriniz");

  const musteri = new Musteri(isim, soyisim, sonuc, urunler);
  let odencek = musteri.hesapla();
  alert(`
    Müşteri Bilgileri: ${isim},${soyisim}
    Ödenecek Tutar: ${odencek}`);
} else {
  const musteri = new Musteri(null, null, sonuc, urunler);
  odencek = musteri.hesapla();
  alert(`Ödencek Tutar: ${odencek}`);
}
