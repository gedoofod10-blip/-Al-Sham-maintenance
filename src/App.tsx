import { useCallback, useState } from "react";
import type { Service } from "./config/site";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Pitch } from "./components/Pitch";
import { Services } from "./components/Services";
import { WhyUs } from "./components/WhyUs";
import { Gallery } from "./components/Gallery";
import { Booking, type BookingPreset } from "./components/Booking";
import { Social } from "./components/Social";
import { Location } from "./components/Location";
import { Reviews } from "./components/Reviews";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp, MobileContactBar } from "./components/FloatingContact";
import { SeoHead } from "./components/SeoHead";

function scrollToBooking() {
  // ننتظر إغلاق أي نافذة منبثقة ثم نتمرر إلى النموذج
  window.setTimeout(() => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 60);
}

export default function App() {
  const [preset, setPreset] = useState<BookingPreset>({ deviceType: "", nonce: 0 });

  /** اختيار خدمة => تحديد نوع الجهاز تلقائياً في نموذج الحجز */
  const bookService = useCallback((s: Service) => {
    setPreset((p) => ({ deviceType: s.deviceType, serviceTitle: s.title, nonce: p.nonce + 1 }));
    scrollToBooking();
  }, []);

  return (
    <>
      <SeoHead />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[100] focus:rounded-xl focus:bg-copper focus:px-4 focus:py-3 focus:font-bold focus:text-deep-950"
      >
        تخطي إلى المحتوى
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Pitch onRequest={scrollToBooking} />
        <Services onBook={bookService} />
        <WhyUs />
        <Gallery />
        <Booking preset={preset} />
        <Social />
        <Location />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileContactBar />
    </>
  );
}
