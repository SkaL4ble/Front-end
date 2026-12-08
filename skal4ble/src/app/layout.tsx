import type { Metadata } from "next";
import { Chakra_Petch, Sansation } from "next/font/google";
import MicroSlatsBackground from "../components/ui/background/MicroSlatsBackground";
import "./globals.css";
import { Sidebar } from "@/src/components/ui/sidebar/sidebar";
import { Providers } from "./providers";

//? Configurando a Chakra Petch
const chakraPetch = Chakra_Petch({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-chakra-petch",
});

//? Configurando a Sansation
const sansation = Sansation({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-sansation",
});

export const metadata: Metadata = {
  title: "SkaL4ble",
  description: "Aplicação Next.js", //* Mudar a descrição depois...
};

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${chakraPetch.variable} ${sansation.variable} h-full antialiased`}>
      <head>
        <script
          // Aplica o tema salvo antes da primeira pintura para evitar "flash" branco
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("skal4ble.theme");var c=localStorage.getItem("skal4ble.contrast");document.documentElement.setAttribute("data-theme",t==="dark"?"dark":"light");document.documentElement.setAttribute("data-contrast",c==="high"?"high":"normal");}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sansation">
        <Providers>
          <MicroSlatsBackground>
            {children}
          </MicroSlatsBackground>
        </Providers>
      </body>
    </html>
  );
}