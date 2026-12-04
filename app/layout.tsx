import type { Metadata } from "next";
import { LanguageProvider } from "./language-provider";
import { SiteChrome } from "./site-chrome";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dev Hideout | Diêgo Sampaio",
  description: "Portfólio de Diego Sampaio, Desenvolvedor Full Stack Pleno com foco em back-end."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <LanguageProvider><SiteChrome>{children}</SiteChrome></LanguageProvider>
      </body>
    </html>
  );
}
