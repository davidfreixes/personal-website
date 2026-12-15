import Seo from "@/client/landing/seo";
import Contact from "@/client/general/components/contact";
import Footer from "@/client/landing/footer";
import Header from "@/client/landing/header";
import PageClient, { useScroll } from "@/client/general/page-client";

export async function getStaticProps(context: { locale: string }) {
  const layoutContent = (
    await import(`../public/locales/layout/${context.locale}.json`)
  ).default;
  const pageContent = (
    await import(`../public/locales/contact/${context.locale}.json`)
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

function ContactPageContent() {
  const { isScrolled } = useScroll();

  return (
    <>
      <Seo page="contact" />
      <Header isScrolled={isScrolled} />
      <Contact />
      <Footer />
    </>
  );
}

export default function ContactPage() {
  return (
    <PageClient>
      <ContactPageContent />
    </PageClient>
  );
}
