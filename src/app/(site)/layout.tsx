import { AvisoDesenvolvimento } from "@/components/AvisoDesenvolvimento";
import { BotaoPedirFixo } from "@/components/BotaoPedirFixo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AvisoDesenvolvimento />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <BotaoPedirFixo />
    </>
  );
}
