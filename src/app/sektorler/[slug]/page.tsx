import { sektorler } from "../sektorData";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!Object.hasOwn(sektorler, slug)) return notFound();
  const sektor = sektorler[slug as keyof typeof sektorler];

  return (
    <main className="section">
      <div className="container prose max-w-3xl">

        <h1>{sektor.title}</h1>

        {sektor.intro.map((text, i) => (
          <p key={i}>{text}</p>
        ))}

        <h2>Bu sektörde sunduğumuz başlıca hizmetler</h2>

        <ul>
          {sektor.services.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

      </div>
    </main>
  );
}
