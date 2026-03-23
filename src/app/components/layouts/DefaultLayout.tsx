import type { ReactNode } from "react";
import { Nav } from "@components/Nav";
import type { DefaultConfig } from "@configs/defaultConfig";

export function DefaultLayout({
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
    </div>
  );
}
