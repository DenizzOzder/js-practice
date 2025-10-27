class MigrosBase {
  constructor(isim, soyisim, kartVarmi, urunler) {
    this.isim = isim;
    this.soyisim = soyisim;
    this.kartVarmi = kartVarmi;
    this.urunler = urunler;
  }
  hesapla() {
    let toplamTutar = 0;
    let indirimOrani = 10;

    if (this.urunlerKontrol(this.urunler)) {
      if (this.kartVarmi) {
        debugger;
        this.urunler.forEach((urun) => {
          toplamTutar += (urun.fiyat * (100 - indirimOrani)) / 100;
        });
      } else {
        toplamTutar += urunler.fiyat;
      }
    } else {
      alert(`Urun yok, önce ürün ekleyin.`);
    }
    return toplamTutar;
  }
  urunlerKontrol(urunler) {
    if (urunler != null && urunler.length > 0) {
      return true;
    }
    return false;
  }
}
