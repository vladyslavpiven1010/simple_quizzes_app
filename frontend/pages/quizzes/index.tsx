import Head from 'next/head';
import { QuizList } from '@/components/quiz-list';

export default function QuizzesPage() {
  return (
    <>
      <Head>
        <title>Your quizzes · Quizcraft</title>
      </Head>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <QuizList />
      </div>
    </>
  );
}
