import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function PageShell({ children, adLanding=false }: { children: React.ReactNode; adLanding?:boolean }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer adLanding={adLanding} production={process.env.VERCEL_ENV==="production"} />
      <FloatingWhatsApp />
    </>
  );
}
