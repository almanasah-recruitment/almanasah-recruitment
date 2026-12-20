import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function PageShell({ children, countryPage=false }: { children: React.ReactNode; countryPage?:boolean }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer countryPage={countryPage} production={process.env.VERCEL_ENV==="production"} />
      <FloatingWhatsApp />
    </>
  );
}
