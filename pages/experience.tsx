import Experience from "@/client/general/components/experience";
import Footer from "@/client/landing/footer";
import Header from "@/client/landing/header";
import { useEffect, useState } from "react";

export default function ExperiencePage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <Header isScrolled={isScrolled} />
      <Experience />
      <Footer />
    </>
  );
}
