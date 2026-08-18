import { ListChecks } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b border-black/[0.06] bg-paper/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/quizzes"
          className="focus-ring flex items-center gap-2 rounded-lg text-lg font-bold"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-leaf-600 text-white">
            <ListChecks aria-hidden="true" size={18} />
          </span>
          Quizcraft
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-3">
          <Link href="/create" className="button-primary px-4 py-2.5 sm:px-5">
            Create quiz
          </Link>
        </nav>
      </div>
    </header>
  );
}
