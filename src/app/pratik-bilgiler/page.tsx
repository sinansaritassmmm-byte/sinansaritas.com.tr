import Link from "next/link";
import { pratikBilgiler } from "../../data/pratikBilgiler";

export default function PratikBilgilerPage() {
  const { donem, asgari, asgariDuyurusu, sgk, kdv } = pratikBilgiler;

  return (
    <main className="section">
      <div className="container">
        <h1 className="section-title">Pratik Bilgiler</h1>
        <p className="section-intro">
          Asgari ücret, SGK prime esas kazanç sınırları ve resmî vergi kaynakları.
        </p>

        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
          <a className="btn btn-outline" href="#asgari">Asgari Ücret</a>
          <a className="btn btn-outline" href="#sgk">SGK</a>
          <a className="btn btn-outline" href="#kdv">KDV</a>
          <a className="btn btn-outline" href="#resmi">Resmî Kaynaklar</a>
        </div>

        <div className="grid" style={{ marginTop: "1rem" }}>
          <article id="asgari" className="card soft">
            <h2>Asgari Ücret</h2>
            <p>{donem}</p>
            <p>
              <strong>Brüt</strong> {asgari.brut} TL<br />
              <strong>Net</strong> {asgari.net} TL
            </p>
            <a href={asgari.link} target="_blank" rel="noreferrer">
              ÇSGB 2026 hesaplama tablosu
            </a>
            <p style={{ marginTop: "1rem" }}>
              <strong>{asgariDuyurusu.yil} için açıklanan net asgari ücret</strong>
              <br />
              {asgariDuyurusu.net} TL
            </p>
            <a href={asgariDuyurusu.link} target="_blank" rel="noreferrer">
              ÇSGB {asgariDuyurusu.yil} duyurusu
            </a>
          </article>

          <article id="sgk" className="card soft">
            <h2>SGK Prime Esas Kazanç</h2>
            <p>{donem} · Özel sektör 4/a</p>
            <p>
              <strong>Günlük alt sınır</strong> {sgk.gunlukAlt} TL<br />
              <strong>Günlük üst sınır</strong> {sgk.gunlukUst} TL<br />
              <strong>Aylık alt sınır</strong> {sgk.aylikAlt} TL<br />
              <strong>Aylık üst sınır</strong> {sgk.aylikUst} TL
            </p>
            <a href={sgk.link} target="_blank" rel="noreferrer">
              SGK 2026 prime esas kazanç duyurusu
            </a>
          </article>

          <article id="kdv" className="card soft">
            <h2>KDV Oranları</h2>
            <p>Mal ve hizmete göre uygulanan oranlar için GİB listesini inceleyebilirsiniz.</p>
            <a href={kdv.link} target="_blank" rel="noreferrer">
              GİB KDV Oranları Listesi
            </a>
          </article>

          <article id="resmi" className="card soft">
            <h2>Vergi Takvimi ve e-Belge</h2>
            <div style={{ display: "grid", gap: "0.5rem", marginTop: "0.7rem" }}>
              <a href="https://gib.gov.tr/vergi-takvimi" target="_blank" rel="noreferrer">
                GİB Vergi Takvimi
              </a>
              <a href="https://dijital.gib.gov.tr/" target="_blank" rel="noreferrer">
                Dijital Vergi Dairesi
              </a>
              <Link href="/pratik-bilgiler/e-defter-e-fatura">
                E-Defter, e-Fatura ve tevkifat
              </Link>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
