import type { ReactNode } from "react";
import { Nav } from "@components/Nav";
import { CarInsuranceFooter } from "@components/Footers/CarInsurance";
import type { DefaultConfig } from "@configs/defaultConfig";

export function CarInsuranceLayout({
  siteConfig,
  children,
}: {
  siteConfig: DefaultConfig;
  children: ReactNode;
}) {
  return (
    <div className="max-w-6xl mx-auto min-h-screen flex flex-col px-8">
      <Nav brandInfo={siteConfig.site} />
      <main className="flex-grow w-full mx-auto py-8">
        {children}
      </main>
      <CarInsuranceFooter siteInfo={siteConfig.site} />
    </div>
  );
}
