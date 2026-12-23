import type { Metadata } from "next";
import type { ReactNode } from "react";
import SectorCTAFromPath from "../components/SectorCTAFromPath";

export const metadata: Metadata = {
  title: "Sektörlere Göre Muhasebe | Sinan Sarıtaş SMMM",
  description:
    "E-ticaret, ulaştırma, imalat, yeme-içme ve serbest meslek faaliyetlerinde muhasebe ve e-Belge işlemleri.",
};

export default function SektorlerLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <SectorCTAFromPath />
    </>
  );
}
