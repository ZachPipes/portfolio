import Link from "next/link";
import resume from "@/data/resume.json";
import { GitHubMark, LinkedInMark } from "@/components/icons";
import { iconLink, pageContainer } from "@/lib/styles";

const linkIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  GitHub: GitHubMark,
  LinkedIn: LinkedInMark,
};

export default function Home() {
  return (
    <main className="flex-1">
      <div
        className={`flex min-h-[70vh] flex-col items-center justify-center text-center ${pageContainer}`}
      >
        <h1 className="font-serif text-5xl font-medium sm:text-6xl">
          {resume.name}
        </h1>
        <p className="mt-2 text-foreground/70">
          {resume.title} · {resume.location}
        </p>

        <span className="mt-6 h-0.5 w-12 bg-accent" />

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">
          {resume.summary}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          <Link href="/resume" className={iconLink}>
            View Résumé
          </Link>
          <Link href="/blog" className={iconLink}>
            Read the Blog
          </Link>
          {resume.links.map((link) => {
            const Icon = linkIcons[link.label];
            return (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={iconLink}
              >
                {Icon && <Icon className="size-4" />}
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </main>
  );
}
