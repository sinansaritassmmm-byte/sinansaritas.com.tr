export default function HizmetlerPage() {
  const hizmetler = [
    {
      title: "Aylık Muhasebe & Beyannameler",
      desc:
        "KDV, Muhtasar ve Prim Hizmet, geçici vergi, gelir ve kurumlar vergisi beyannamelerinin hazırlanması, tahakkuk ve dönem sonu kayıt kontrolleri.",
      bullets: [
        "KDV / Muhtasar / Geçici vergi",
        "E-beyanname ve tahakkuk takibi",
        "Aylık kapanış ve kontrol",
      ],
    },
    {
      title: "E-Defter / E-Fatura / E-Arşiv Süreç Yönetimi",
      desc:
        "e-Fatura ve e-Arşiv süreçlerinin kurulumu, e-Defter ve berat işlemleri, kayıt ve arşiv kontrolleri.",
      bullets: ["e-Fatura ve e-Arşiv", "e-Defter ve berat işlemleri", "Kayıt ve arşiv kontrolleri"],
    },
    {
      title: "SGK, Bordro ve Personel İşlemleri",
      desc:
        "İşe giriş ve çıkış bildirimleri, ücret bordroları, SGK bildirimleri ve işçilik maliyeti hesapları.",
      bullets: ["Bordro", "SGK bildirgeleri", "İşçilik maliyeti hesapları"],
    },
    {
      title: "Raporlama & Finansal Görünürlük",
      desc:
        "Aylık gelir-gider, kârlılık ve nakit akışı raporlarının hazırlanması.",
      bullets: ["Nakit akışı", "Kârlılık analizi", "Aylık yönetim raporları"],
    },
    {
      title: "Şirket Kuruluş & Yapılandırma",
      desc:
        "Şahıs işletmesi, limited ve anonim şirket kuruluşunda vergi dairesi işlemleri, hesap planı ve e-Belge geçişine ilişkin destek.",
      bullets: ["Şirket kuruluş süreçleri", "E-belge geçiş planı", "Hesap planı kurgu"],
    },
    {
      title: "Danışmanlık & Uygulama Desteği",
      desc:
        "Vergi ve muhasebe mevzuatının uygulanmasına ilişkin danışmanlık ve süreç düzenleme desteği.",
      bullets: ["Mevzuat & uygulama", "Süreç tasarımı", "Denetim öncesi hazırlık"],
    },
  ];

  const sektorler = [
    { slug: "e-ticaret-muhasebe", title: "E-Ticaret", icon: "🛒" },
    { slug: "kargo-kurye-muhasebe", title: "Kargo / Kurye", icon: "🚚" },
    { slug: "basit-usulden-gercek-usule-gecis", title: "Basit → Gerçek Usul", icon: "🧾" },
    { slug: "imalat-sanayi-muhasebe", title: "İmalat / Sanayi", icon: "🏭" },
    { slug: "restoran-kafe-muhasebe", title: "Restoran / Kafe", icon: "☕" },
    { slug: "yazilim-it-muhasebe", title: "Yazılım / IT", icon: "💻" },
  ];

  return (
    <main className="section">
      <div className="container">
        <p className="hero-kicker">Hizmetler</p>

        <h1 className="hero-title" style={{ fontSize: "clamp(28px, 3.5vw, 42px)" }}>
          Mali Müşavirlik ve Muhasebe Hizmetleri
        </h1>

        <p className="hero-subtitle" style={{ maxWidth: 900 }}>
          İstanbul Sarıyer’de muhasebe, beyanname, bordro ve e-Belge süreçlerine
          ilişkin hizmetler. Hizmetin kapsamı işletmenin faaliyet alanına ve
          ihtiyaçlarına göre belirlenir.
        </p>

        <div className="hero-actions" style={{ marginTop: 18 }}>
          <a
            className="btn btn-primary"
            href="https://wa.me/905435172198"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <a className="btn btn-outline" href="/iletisim">
            İletişim Bilgileri
          </a>
        </div>

        <section className="section" style={{ paddingTop: 26 }}>
          <h2 className="section-title">Hizmet Kapsamı</h2>

          <div className="grid">
            {hizmetler.map((h) => (
              <div key={h.title} className="card">
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
                <ul style={{ marginTop: 10, paddingLeft: 18 }}>
                  {h.bullets.map((b) => (
                    <li key={b} style={{ margin: "6px 0" }}>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section" style={{ paddingTop: 10 }}>
          <div className="card" style={{ padding: 18 }}>
            <h2 style={{ marginTop: 0 }}>Kayıt ve Mutabakat Kontrolleri</h2>
            <ul style={{ paddingLeft: 18, margin: 0 }}>
              <li style={{ margin: "6px 0" }}>
                Banka/pos hareketleri ↔ satış/fatura ↔ e-belge kontrolü
              </li>
              <li style={{ margin: "6px 0" }}>
                E-defter öncesi aylık kapanış kontrol listesi
              </li>
              <li style={{ margin: "6px 0" }}>
                İade/iptal/komisyon gibi kalemlerin doğru sınıflandırılması
              </li>
            </ul>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 10 }}>
          <h2 className="section-title">Sektörlere Göre Muhasebe</h2>

          <div className="grid">
            {sektorler.map((s) => (
              <a
                key={s.slug}
                className="card"
                href={`/sektorler/${s.slug}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <h3 style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span aria-hidden="true">{s.icon}</span>
                  <span>{s.title}</span>
                </h3>
                <p style={{ marginBottom: 0 }}>
                  Detayları gör →
                </p>
              </a>
            ))}
          </div>
        </section>

        <section className="section" style={{ paddingTop: 10 }}>
          <div className="contact-box">
            <p className="contact-box-title">İletişim</p>
            <p className="contact-box-text">
              Büro adresi ve iletişim bilgilerine İletişim sayfasından ulaşabilirsiniz.
            </p>
            <a
              className="btn btn-primary full"
              href="/iletisim"
            >
              İletişim Bilgileri
            </a>
          </div>
        </section>

        <p style={{ marginTop: 14, opacity: 0.85 }}>
          Not: Bu sayfa bilgilendirme amaçlıdır. Hizmet kapsamı, işletmenin faaliyet alanı ve süreçlerine göre
          değişebilir.
        </p>
      </div>
    </main>
  );
}
