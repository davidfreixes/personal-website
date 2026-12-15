import Seo from "@/client/landing/seo";
import Experience from "@/client/general/components/experience";
import Footer from "@/client/landing/footer";
import Header from "@/client/landing/header";
import PageClient, { useScroll } from "@/client/general/page-client";

export async function getStaticProps(context: { locale: string }) {
  const layoutContent = (
    await import(`../public/locales/layout/${context.locale}.json`)
  ).default;
  const pageContent = (
    await import(`../public/locales/experience/${context.locale}.json`)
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

function ExperiencePageContent() {
  const { isScrolled } = useScroll();

  return (
    <>
      <Seo page="experience" />
      <Header isScrolled={isScrolled} />
      <Experience />
      <Footer />
    </>
  );
}

export default function ExperiencePage() {
  return (
    <PageClient>
      <ExperiencePageContent />
    </PageClient>
  );
}
