import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { ArrowLeft, Check, ListChecks } from 'lucide-react';
import Head from 'next/head';
import Link from 'next/link';
import { ApiError, quizApi } from '@/services/api';
import type { Question, Quiz } from '@/services/types';

interface QuizDetailsPageProps {
  quiz: Quiz;
}

export const getServerSideProps: GetServerSideProps<QuizDetailsPageProps> = async ({ params }) => {
  const id = params?.id;
  if (typeof id !== 'string') {
    return { notFound: true };
  }

  try {
    return { props: { quiz: await quizApi.get(id) } };
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return { notFound: true };
    }
    throw error;
  }
};

export default function QuizDetailsPage({
  quiz,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>{quiz.title} · Quizcraft</title>
        <meta
          name="description"
          content={`${quiz.questions.length} question quiz: ${quiz.title}`}
        />
      </Head>
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <Link
          href="/quizzes"
          className="focus-ring mb-8 inline-flex items-center gap-2 rounded-full text-sm font-bold text-black/55 hover:text-leaf-700"
        >
          <ArrowLeft size={16} /> Back to quizzes
        </Link>

        <header className="mb-7 rounded-[2rem] bg-ink p-7 text-white shadow-card sm:p-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white/75">
            <ListChecks size={14} /> Quiz overview
          </div>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-[-0.04em] sm:text-5xl">
            {quiz.title}
          </h1>
          <p className="mt-4 text-sm text-white/55">
            {quiz.questions.length} {quiz.questions.length === 1 ? 'question' : 'questions'} ·
            Read-only view
          </p>
        </header>

        <div className="space-y-5">
          {quiz.questions.map((question, index) => (
            <QuestionPreview key={question.id} question={question} index={index} />
          ))}
        </div>
      </div>
    </>
  );
}

function QuestionPreview({ question, index }: { question: Question; index: number }) {
  return (
    <article className="rounded-[2rem] border border-black/[0.07] bg-white p-6 shadow-card sm:p-8">
      <div className="flex gap-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-leaf-100 text-sm font-extrabold text-leaf-700">
          {index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <h2 className="text-lg font-bold leading-snug">{question.text}</h2>
            <span className="w-fit shrink-0 rounded-full bg-paper px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.13em] text-black/45">
              {question.type === 'boolean'
                ? 'True / False'
                : question.type === 'input'
                  ? 'Short answer'
                  : 'Multiple choice'}
            </span>
          </div>
          <div className="mt-5">
            {question.type === 'boolean' && (
              <BooleanPreview answer={question.correctAnswer as boolean} />
            )}
            {question.type === 'input' && (
              <div className="field flex items-center justify-between bg-paper/50 text-black/65">
                <span>{question.correctAnswer as string}</span>
                <Check aria-label="Correct answer" className="text-leaf-600" size={17} />
              </div>
            )}
            {question.type === 'checkbox' && (
              <div className="space-y-2.5">
                {(question.options ?? []).map((option) => {
                  const isCorrect = (question.correctAnswer as string[]).includes(option);
                  return (
                    <label
                      key={option}
                      className={`flex items-center gap-3 rounded-2xl border p-3.5 text-sm font-semibold ${
                        isCorrect
                          ? 'border-leaf-500/30 bg-leaf-50 text-leaf-700'
                          : 'border-black/10 bg-paper/35 text-black/55'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isCorrect}
                        readOnly
                        disabled
                        className="size-4 accent-leaf-600"
                      />
                      {option}
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function BooleanPreview({ answer }: { answer: boolean }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {[true, false].map((value) => (
        <label
          key={String(value)}
          className={`flex items-center gap-3 rounded-2xl border p-4 text-sm font-semibold ${
            value === answer
              ? 'border-leaf-500/30 bg-leaf-50 text-leaf-700'
              : 'border-black/10 bg-paper/35 text-black/45'
          }`}
        >
          <input
            type="radio"
            checked={value === answer}
            readOnly
            disabled
            className="size-4 accent-leaf-600"
          />
          {value ? 'True' : 'False'}
        </label>
      ))}
    </div>
  );
}
