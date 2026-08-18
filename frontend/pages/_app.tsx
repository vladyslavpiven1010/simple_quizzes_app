import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Manrope } from 'next/font/google';
import { Header } from '@/components/header';
import '@/styles/globals.css';

const manrope = Manrope({ subsets: ['latin'] });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={manrope.className}>
      <Head>
        <title>Quizcraft</title>
        <meta name="description" content="Build and organize flexible quizzes in minutes." />
      </Head>
      <Header />
      <main>
        <Component {...pageProps} />
      </main>
    </div>
  );
}
