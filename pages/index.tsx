import Seo from "@/client/landing/seo";
import Hero from "@/client/home/hero";
import GithubActivity from "@/client/home/github-activity";
import MiniContact from "@/client/home/mini-contact";
import MiniExperience from "@/client/home/mini-experience";
import MiniProjects from "@/client/home/mini-projects";
import MiniStudies from "@/client/home/mini-studies";
import Skills from "@/client/home/skills";
import Header from "@/client/landing/header";
import Footer from "@/client/landing/footer";
import HomeClient, { useScroll } from "@/client/home/home-client";

export async function getStaticProps(context: { locale: string }) {
  const layoutContent = (
    await import(`../public/locales/layout/${context.locale}.json`)
  ).default;
  const pageContent = (
    await import(`../public/locales/home/${context.locale}.json`)
  ).default;
  const projectsContent = (
    await import(`../public/locales/projects/${context.locale}.json`)
  ).default;
  const studiesContent = (
    await import(`../public/locales/studies/${context.locale}.json`)
  ).default;
  const githubContent = (
    await import(`../public/locales/github/${context.locale}.json`)
  ).default;
  
  return {
    props: {
      messages: {
        ...layoutContent,
        ...pageContent,
        ...projectsContent,
        ...studiesContent,
        ...githubContent,
      },
    },
  };
}

function HomeContent() {
  const { isScrolled } = useScroll();
  
  return (
    <>
      <Seo page="home" />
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

export default function Home() {
  return (
    <HomeClient>
      <HomeContent />
    </HomeClient>
  );
}
