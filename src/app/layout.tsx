import { getRequestConfig } from "@configs/getRequestConfig";
import "./globals.css";
import type { JSX, ReactNode } from "react";
import type { Metadata } from "next";
import { layouts, type LayoutKey } from "@layouts/index";

export const generateMetadata = async (): Promise<Metadata> => {
  const siteConfig = await getRequestConfig();

  return {
    title: siteConfig.site.title,
    description: siteConfig.site.description,
  };
};

const getHeadScriptUrls = (scripts: Record<string, string>): string[] =>
  Object.values(scripts).filter(Boolean);

const getHeadFontLinks = (fonts: string[] = []): JSX.Element[] => 
  fonts.map((href) => <link key={href} href={href} rel="stylesheet" />);


export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const siteConfig = await getRequestConfig();
  const headScriptUrls = getHeadScriptUrls({
    GA: siteConfig.features.GA.scriptUrl + siteConfig.features.GA.id,
    GTM: siteConfig.features.GTM.scriptUrl + siteConfig.features.GTM.id,
    ringba: siteConfig.features.ringba.scriptUrl + siteConfig.features.ringba.id,
  });
  const headFontLinks = getHeadFontLinks(siteConfig.theme.fonts);
  const layoutKey = (siteConfig.theme.layout ?? "default") as LayoutKey;
  const SiteLayout = layouts[layoutKey] ?? layouts["default"];

console.log("Site Config:", siteConfig);
  return (
    <html style={{
      '--mainColor': siteConfig.theme.primaryColor,
      '--secondaryColor': siteConfig.theme.secondaryColor,
      '--fontFamily': siteConfig.theme.fontFamily,
      '--radioButtonColor': siteConfig.theme.radioButtonColor,
    } as React.CSSProperties}>
      <head>
        {/* Favicon */}
        {siteConfig.site.favicon && <link key={siteConfig.site.favicon} rel="icon" href={`favicons/${siteConfig.site.favicon}`} />}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {headScriptUrls.map((src) => (
          <script key={src} src={src} async />
        ))}
        {headFontLinks.map((link) => (
          <link key={link.props.href} href={link.props.href} rel="stylesheet" />
        ))}
      </head>
      <body className={`antialiased`}>
        <SiteLayout siteConfig={siteConfig}>
          {children}
        </SiteLayout>
      </body>
    </html>
  );
}
