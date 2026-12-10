
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import Formula from "@/components/sections/Formula";
import ProductLineup from "@/components/sections/ProductLineup";
import Mindset from "@/components/sections/Mindset";
import Science from "@/components/sections/Science";
import Closing from "@/components/sections/Closing";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Formula />
        <ProductLineup />
        <Mindset />
        <Science />
        <Closing />
      </main>

      <Footer />
    </>
  );
}
