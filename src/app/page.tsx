"use client";

import { useEffect, useState } from "react";

/* ===========================
 *  TİPLER
 * =========================== */
type FxItem = {
  code: string;
  buy: string;  // Alış
  sell: string; // Satış
};

type FxRate = { buying: number | null; selling: number | null };

const fxNumber = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
});

/* ===========================
 *  ANA SAYFA
 * =========================== */
export default function Page() {
  /* ===========================
   *  YUKARI ÇIK BUTONU
   * =========================== */
  useEffect(() => {
    const btn = document.getElementById("scrollTopBtn");
    if (!btn) return;

    const onScroll = () => {
      if (window.scrollY > 300) btn.classList.add("show");
      else btn.classList.remove("show");
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ===========================
   *  TCMB TÜM KURLAR (ALIŞ / SATIŞ)
   * =========================== */
  const [fxList, setFxList] = useState<FxItem[] | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadFx() {
      try {
        const res = await fetch("/api/tcmb", { signal: controller.signal });
        if (!res.ok) throw new Error("Kur kaynağına ulaşılamadı.");

        const { data } = (await res.json()) as { data: Record<string, FxRate> };
        const items = Object.entries(data)
          .filter(([, rate]) => rate.buying !== null || rate.selling !== null)
          .map(([code, rate]) => ({
            code,
            buy: rate.buying === null ? "—" : fxNumber.format(rate.buying),
            sell: rate.selling === null ? "—" : fxNumber.format(rate.selling),
          }));
        setFxList(items);
      } catch {
        if (!controller.signal.aborted) setFxList([]);
      }
    }

    void loadFx();
    return () => controller.abort();
  }, []);

  return (
    <>
      <main id="anasayfa">

        {/* ===========================
         *  KAYAN KUR BANDI (TÜM KURLAR)
         * =========================== */}
        <div className="fx-marquee" aria-label="TCMB döviz kurları">
          {fxList?.length ? (
            <div className="fx-track">
              {fxList.map((rate) => (
                <span key={rate.code}>
                  <strong>{rate.code}</strong> A: {rate.buy} / S: {rate.sell}
                </span>
              ))}
              {fxList.map((rate) => (
                <span key={rate.code + "-repeat"} aria-hidden="true">
                  <strong>{rate.code}</strong> A: {rate.buy} / S: {rate.sell}
                </span>
              ))}
            </div>
          ) : (
            <span className="container" role="status">
              {fxList === null ? "TCMB kurları yükleniyor." : "TCMB kurları şu anda görüntülenemiyor."}
            </span>
          )}
        </div>

        {/* ===========================
         *  HERO
         * =========================== */}
        <section className="hero">
          <div className="container">
            <p className="hero-kicker">
              Sinan Sarıtaş — Serbest Muhasebeci Mali Müşavir
            </p>

            <h1 className="hero-title">
              Mali Müşavirlik ve Muhasebe Hizmetleri
            </h1>

            <p className="hero-subtitle">
              İstanbul Sarıyer’de KOBİ’ler, şirketler ve bireysel mükellefler
              için muhasebe, vergi, bordro ve e-Belge hizmetleri.
            </p>

            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href="/iletisim"
              >
                İletişim Bilgileri
              </a>
              <a className="btn btn-outline" href="#hizmetler">
                Hizmetleri Gör
              </a>
            </div>

            <div className="hero-highlight">
              <span>📍 İstanbul</span>
              <span>📑 SMMM Ruhsatlı</span>
              <span>👨‍💼 KOBİ ve bireysel mükellefler</span>
            </div>
          </div>
        </section>

        {/* ===========================
         *  SEKTÖRLER
         * =========================== */}
        {/* SEKTÖRLER */}
<section className="section" id="sektorler">
  <div className="container">
    <h2 className="section-title">Hizmet Verdiğimiz Sektörler</h2>
    <p className="section-intro">
      Farklı sektörlerin muhasebe, vergi ve mevzuat ihtiyaçlarına özel çözümler
      sunuyoruz. Aşağıdaki sektörlerden size uygun olanı seçerek detaylı bilgi
      alabilirsiniz.
    </p>

    <div className="grid">
      {/* Öncelikli sektörler */}
      <a href="/sektorler/e-ticaret-muhasebe" className="card">
        <h3>🛒 E-Ticaret</h3>
        <p>
          Pazaryeri, e-ticaret sitesi ve online satış yapan firmalar için
          e-fatura, KDV ve stok odaklı muhasebe çözümleri.
        </p>
      </a>

      <a href="/sektorler/kargo-kurye-muhasebe" className="card">
        <h3>🚚 Kargo & Kurye</h3>
        <p>
          Kurye, dağıtım ve lojistik firmalarına özel gider, araç, SGK ve
          sözleşme süreçlerinin takibi.
        </p>
      </a>

      <a href="/sektorler/basit-usulden-gercek-usule-gecis" className="card">
        <h3>📄 Basit Usul → Gerçek Usul</h3>
        <p>
          İş hacmi büyüyen esnaflar için gerçek usule geçiş, defter düzeni ve
          vergi planlaması.
        </p>
      </a>

      {/* Diğer sektörler */}
      <a href="/sektorler/imalat-sanayi-muhasebe" className="card">
        <h3>🏭 İmalat & Sanayi</h3>
        <p>
          Üretim yapan işletmeler için maliyet, stok, fire ve kapasite odaklı
          muhasebe çözümleri.
        </p>
      </a>

      <a href="/sektorler/restoran-kafe-muhasebe" className="card">
        <h3>☕ Restoran & Kafe</h3>
        <p>
          Adisyon, POS, personel ve günlük ciro takibi odaklı muhasebe hizmetleri.
        </p>
      </a>

      <a href="/sektorler/serbest-meslek-muhasebe" className="card">
        <h3>👨‍💼 Serbest Meslek</h3>
        <p>
          Avukat, doktor, mimar ve serbest çalışanlar için gelir-gider ve vergi
          takibi.
        </p>
      </a>
    </div>

    <div style={{ textAlign: "center", marginTop: 20 }}>
      <a href="/sektorler" className="btn btn-outline">
        Tüm Sektörleri Gör →
      </a>
    </div>
  </div>
</section>


        {/* ===========================
         *  HİZMETLER
         * =========================== */}
        <section id="hizmetler" className="section">
          <div className="container">
            <h2 className="section-title">Hizmetler</h2>
            <p className="section-intro">
              Mali yükümlülüklerinizi güvenle yönetmeniz için uçtan uca hizmet
              sunuyorum.
            </p>
          </div>
        </section>

        {/* ===========================
         *  YUKARI ÇIK
         * =========================== */}
        <button
          id="scrollTopBtn"
          className="scroll-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>
    </>
  );
}
