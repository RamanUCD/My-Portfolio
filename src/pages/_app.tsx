import Layout from "@/components/layout/Layout";
import Loading from "@/components/loader/Loading";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import {
  Poppins,
  Space_Grotesk,
  Manrope,
  JetBrains_Mono,
  Inter,
  
} from "next/font/google";
import Head from "next/head";
import { useRouter } from "next/router";
import { Suspense, useEffect, useState } from "react";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-space",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-manrope",
});

const jetBrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-code",
});
export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial page load delay
    const timer = setTimeout(() => setLoading(false), 1900);
  }, [router]);
  return (
    <main
      className={`${spaceGrotesk.variable} ${manrope.variable} ${jetBrains.variable}`}
    >
      <Head>
        <title>Raman | Project Manager</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {loading ? (
        <Loading />
      ) : (
        <Layout>
          {" "}
          <Component {...pageProps} />{" "}
        </Layout>
      )}
    </main>
  );
}
