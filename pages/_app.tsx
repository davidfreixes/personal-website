import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { MotionConfig } from "framer-motion";
import { NextIntlClientProvider } from "next-intl";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <NextIntlClientProvider
      locale={router.locale}
      timeZone="Europe/Madrid"
      messages={pageProps.messages}
    >
      {/* Respect the visitor's "reduce motion" setting in every framer-motion animation. */}
      <MotionConfig reducedMotion="user">
        <Component {...pageProps} />
      </MotionConfig>
    </NextIntlClientProvider>
  );
}
