import Seo from "@/client/landing/seo";
import Studies from "@/client/general/components/studies";
import Footer from "@/client/landing/footer";
import Header from "@/client/landing/header";
import PageClient, { useScroll } from "@/client/general/page-client";

export async function getStaticProps(context: { locale: string }) {
  const layoutContent = (
    await import(`../public/locales/layout/${context.locale}.json`)
  ).default;
  const pageContent = (
    await import(`../public/locales/studies/${context.locale}.json`)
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

function StudiesPageContent() {
  const { isScrolled } = useScroll();

  return (
    <>
      <Seo page="studies" />
      <Header isScrolled={isScrolled} />
      <Studies />
      <Footer />
    </>
  );
}

export default function StudiesPage() {
  return (
    <PageClient>
      <StudiesPageContent />
    </PageClient>
  );
}
