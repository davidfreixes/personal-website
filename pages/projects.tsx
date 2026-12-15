import Seo from "@/client/landing/seo";
import Projects from "@/client/general/components/projects";
import Footer from "@/client/landing/footer";
import Header from "@/client/landing/header";
import PageClient, { useScroll } from "@/client/general/page-client";

export async function getStaticProps(context: { locale: string }) {
  const layoutContent = (
    await import(`../public/locales/layout/${context.locale}.json`)
  ).default;
  const pageContent = (
    await import(`../public/locales/projects/${context.locale}.json`)
  ).default;

  return {
    props: {
      messages: {
        ...layoutContent,
        ...pageContent,
      },
    },
  };
}

function ProjectsPageContent() {
  const { isScrolled } = useScroll();

  return (
    <>
      <Seo page="projects" />
      <Header isScrolled={isScrolled} />
      <Projects />
      <Footer />
    </>
  );
}

export default function ProjectsPage() {
  return (
    <PageClient>
      <ProjectsPageContent />
    </PageClient>
  );
}
