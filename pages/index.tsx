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

export default function Home() {
  return (
    <HomeClient>
      <HomeContent />
    </HomeClient>
  );
}
