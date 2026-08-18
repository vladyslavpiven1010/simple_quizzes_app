import type { GetServerSideProps } from 'next';

export default function HomePage() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: {
    destination: '/quizzes',
    permanent: false,
  },
});
