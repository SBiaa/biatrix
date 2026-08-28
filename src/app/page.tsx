import { NatalChartApp } from "@/components/NatalChartApp";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <NatalChartApp />
      </main>
      <SiteFooter />
    </>
  );
}
