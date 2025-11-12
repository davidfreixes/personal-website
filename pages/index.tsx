"use client";

import Hero from "@/client/home/hero";
import GithubActivity from "@/client/home/github-activity";
import MiniContact from "@/client/home/mini-contact";
import MiniExperience from "@/client/home/mini-experience";
import MiniProjects from "@/client/home/mini-projects";
import MiniStudies from "@/client/home/mini-studies";
import Skills from "@/client/home/skills";
import Header from "@/client/landing/header";
import Footer from "@/client/landing/footer";
import { useEffect, useState } from "react";

export default function Home() {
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

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const scriptId = "linkedin-badge-script";
    const existingScript = document.getElementById(scriptId);

    if (existingScript) {
      return;
    }

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = "https://platform.linkedin.com/badges/js/profile.js";
    script.async = true;
    script.defer = true;
    script.type = "text/javascript";

    document.body.appendChild(script);
  }, []);

  return (
    <>
      <Header isScrolled={isScrolled} />
      <Hero />
      <div className="bg-gradient-to-br from-white via-[#eef3ff] to-[#e0f2fe]">
        <Skills />
        <GithubActivity />
        <MiniExperience />
        <MiniProjects />
        <MiniStudies />
        <MiniContact />
      </div>
      <div className="group fixed bottom-0 right-6 z-50">
        <div className="pointer-events-auto max-w-[320px] overflow-hidden transition-[max-height] duration-700 ease-out max-h-[2.8rem] group-hover:max-h-[420px]">
          <div className="transition-transform duration-1000 ease-out group-hover:translate-y-0">
            <div
              className="badge-base LI-profile-badge" 
              data-locale="es_ES"
              data-size="medium"
              data-theme="dark"
              data-type="HORIZONTAL"
              data-vanity="david-freixes"
              data-version="v1"
            >
              <a
                className="badge-base__link LI-simple-link"
                href="https://es.linkedin.com/in/david-freixes?trk=profile-badge"
              ></a>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
