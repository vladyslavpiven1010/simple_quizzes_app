import { WandSparkles } from 'lucide-react';
import Head from 'next/head';
import { CreateQuizForm } from '@/components/create-quiz-form';

export default function CreateQuizPage() {
  return (
    <>
      <Head>
        <title>Create a quiz · Quizcraft</title>
      </Head>
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-9 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-leaf-100 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-leaf-700">
            <WandSparkles aria-hidden="true" size={14} /> Quiz builder
          </div>
          <h1 className="text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            Shape your next quiz.
          </h1>
          <p className="mt-4 leading-7 text-black/60">
            Mix question formats, mark the correct answers, and publish when everything feels right.
          </p>
        </div>
        <CreateQuizForm />
      </div>
    </>
  );
}
