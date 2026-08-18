import { ArrowLeft } from 'lucide-react';
import Head from 'next/head';
import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Quiz not found · Quizcraft</title>
      </Head>
      <div className="mx-auto grid min-h-[70vh] max-w-xl place-items-center px-5 text-center">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-coral">404</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em]">
            That quiz is no longer here.
          </h1>
          <p className="mt-4 leading-7 text-black/55">
            It may have been deleted, or the link could be incorrect.
          </p>
          <Link href="/quizzes" className="button-primary mt-7">
            <ArrowLeft size={17} /> View all quizzes
          </Link>
        </div>
      </div>
    </>
  );
}
