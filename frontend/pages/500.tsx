import { RotateCcw } from 'lucide-react';
import Head from 'next/head';
import { useRouter } from 'next/router';

export default function ErrorPage() {
  const router = useRouter();

  return (
    <>
      <Head>
        <title>Connection error · Quizcraft</title>
      </Head>
      <div className="mx-auto grid min-h-[70vh] max-w-xl place-items-center px-5 text-center">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-coral">
            Connection error
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em]">
            We couldn’t load this page.
          </h1>
          <p className="mt-4 leading-7 text-black/55">
            Make sure the API is running, then try once more.
          </p>
          <button type="button" onClick={() => router.reload()} className="button-primary mt-7">
            <RotateCcw size={17} /> Try again
          </button>
        </div>
      </div>
    </>
  );
}
