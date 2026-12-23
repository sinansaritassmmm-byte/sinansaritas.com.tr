type Props = {
  sector: string;
};

export default function SectorCTA({ sector }: Props) {
  return (
    <section className="section">
      <div className="container">
        <div className="card" style={{ textAlign: "center" }}>
          <h2>{sector} İçin İletişim</h2>
          <p style={{ marginTop: 8 }}>
            Büro adresi, telefon ve e-posta bilgileri.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 12,
              marginTop: 16,
              flexWrap: "wrap",
            }}
          >
            <a className="btn btn-outline" href="/iletisim">
              İletişim Bilgileri
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
