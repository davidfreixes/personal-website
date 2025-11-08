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
      <Footer />
    </>
  );
}
