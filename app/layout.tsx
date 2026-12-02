import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Frota One | Gestão de Frota",
  description: "Gestão integrada de frota, contratos, manutenção e apropriação.",
  other: {
    "codex-preview": "development",
  },
  icons: { icon: "/icone-site.png", shortcut: "/icone-site.png", apple: "/icone-site.png" },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head><script dangerouslySetInnerHTML={{__html:`(function(){var r=function(){if(sessionStorage.getItem("fo_rec"))return;sessionStorage.setItem("fo_rec","1");Promise.all([("serviceWorker"in navigator)?navigator.serviceWorker.getRegistrations().then(function(l){return Promise.all(l.map(function(x){return x.unregister()}))}):Promise.resolve(),("caches"in window)?caches.keys().then(function(k){return Promise.all(k.map(function(n){return caches.delete(n)}))}):Promise.resolve()]).finally(function(){location.reload()})};window.addEventListener("error",function(e){if(e&&e.target&&e.target.tagName==="SCRIPT")r()},true);window.addEventListener("unhandledrejection",function(e){var m=String(e&&e.reason&&e.reason.message||e&&e.reason||"");if(/ChunkLoadError|Loading chunk|Failed to fetch dynamically/i.test(m))r()});setTimeout(function(){var b=document.body;if(b&&b.innerText.trim().length<10){var d=document.createElement("div");d.style.cssText="position:fixed;inset:0;background:#f8fafc;color:#0f172a;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:sans-serif;padding:24px;text-align:center;z-index:99999";d.innerHTML="<h2 style=margin:0 0 8px>Frota One · Conexao lenta detectada</h2><p style=margin:0 0 16px;color:#475569>A internet demorou para carregar os arquivos do sistema.</p><button onclick=location.reload() style=background:#0b3b70;color:#fff;border:0;padding:12px 20px;border-radius:8px;font-weight:bold;cursor:pointer>Tentar novamente</button>";b.appendChild(d)}},10000)})()`}}/></head><body className="antialiased">{children}</body>
    </html>
  );
}
