'use client';

import { ArrowUpRight, LoaderCircle, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { quizApi } from '@/services/api';
import type { QuizListItem } from '@/services/types';

export function QuizList() {
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    quizApi
      .list(controller.signal)
      .then(setQuizzes)
      .catch((caught: unknown) => {
        if (caught instanceof Error && caught.name !== 'AbortError') setError(caught.message);
      })
      .finally(() => setIsLoading(false));
    return () => controller.abort();
  }, []);

  async function deleteQuiz(quiz: QuizListItem) {
    if (!window.confirm(`Delete “${quiz.title}”? This action cannot be undone.`)) return;

    setDeletingId(quiz.id);
    setError(null);
    try {
      await quizApi.remove(quiz.id);
      setQuizzes((current) => current.filter((item) => item.id !== quiz.id));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not delete the quiz.');
    } finally {
      setDeletingId(null);
    }
  }

  if (isLoading) {
    return (
      <div className="grid min-h-52 place-items-center rounded-[2rem] border border-dashed border-black/15 bg-white/40">
        <LoaderCircle className="animate-spin text-leaf-600" aria-label="Loading quizzes" />
      </div>
    );
  }

  if (quizzes.length === 0 && !error) {
    return (
      <div className="rounded-[2rem] border border-dashed border-black/15 bg-white/55 px-6 py-16 text-center">
        <p className="text-xl font-bold">Your quiz shelf is empty</p>
        <p className="mt-2 text-sm text-black/55">Create the first one and it will appear here.</p>
        <Link href="/create" className="button-secondary mt-6">
          Create first quiz
        </Link>
      </div>
    );
  }

  return (
    <section aria-labelledby="quiz-list-title">
      <div className="mb-5 flex items-center justify-between">
        <h2 id="quiz-list-title" className="text-xl font-bold">
          Available quizzes
        </h2>
        <span className="text-sm font-medium text-black/45">
          {quizzes.length} {quizzes.length === 1 ? 'quiz' : 'quizzes'}
        </span>
      </div>
      {error && (
        <div role="alert" className="mb-5 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {quizzes.map((quiz, index) => (
          <article
            key={quiz.id}
            className="group relative min-h-48 overflow-hidden rounded-[1.75rem] border border-black/[0.07] bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-leaf-500/30"
          >
            <div className="mb-10 flex items-start justify-between gap-4">
              <span className="grid size-10 place-items-center rounded-2xl bg-leaf-50 text-sm font-extrabold text-leaf-700">
                {String(index + 1).padStart(2, '0')}
              </span>
              <button
                type="button"
                disabled={deletingId === quiz.id}
                onClick={() => void deleteQuiz(quiz)}
                aria-label={`Delete ${quiz.title}`}
                className="focus-ring relative z-10 rounded-full p-2 text-black/35 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
              >
                {deletingId === quiz.id ? (
                  <LoaderCircle className="animate-spin" size={18} />
                ) : (
                  <Trash2 size={18} />
                )}
              </button>
            </div>
            <Link
              href={`/quizzes/${quiz.id}`}
              className="focus-ring block rounded-lg after:absolute after:inset-0"
            >
              <h3 className="line-clamp-2 text-xl font-bold leading-snug tracking-[-0.02em]">
                {quiz.title}
              </h3>
              <div className="mt-3 flex items-center justify-between text-sm text-black/50">
                <span>
                  {quiz.questionCount} {quiz.questionCount === 1 ? 'question' : 'questions'}
                </span>
                <ArrowUpRight
                  className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  size={17}
                />
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
