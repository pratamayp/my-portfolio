import { Link } from 'react-router-dom';

import { ROUTES } from '@/lib';

export interface FooterProps {
  ownerName: string;
  githubUrl: string;
}

export function Footer({ ownerName, githubUrl }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-border/80 relative z-10 border-t">
      <div className="text-muted-foreground mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm sm:flex-row md:px-10">
        <p>
          &copy; {currentYear} {ownerName}. Built with craft.
        </p>
        <div className="flex items-center gap-5">
          <a href="#hero" className="hover:text-foreground transition-colors">
            Top
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <Link
            to={ROUTES.LAB}
            className="hover:text-foreground transition-colors"
          >
            Lab
          </Link>
        </div>
      </div>
    </footer>
  );
}
