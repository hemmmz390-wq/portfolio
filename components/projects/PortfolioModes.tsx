import Link from "next/link";

const modes = [
  { id: "web", href: "/work", label: "Web Projects", description: "Websites, web apps, and digital products." },
  { id: "creative", href: "/creative", label: "Creative", description: "Photography, poster design, and social media." },
] as const;

export function PortfolioModes({ active }: { active?: (typeof modes)[number]["id"] }) {
  return (
    <nav aria-label="Portfolio modes" className="grid gap-4 tablet:grid-cols-2">
      {modes.map((mode) => (
        <Link
          key={mode.id}
          href={mode.href}
          aria-current={active === mode.id ? "page" : undefined}
          className="group flex min-h-28 items-center justify-between gap-4 border border-border bg-background/60 p-5 transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-4 aria-[current=page]:border-foreground tablet:p-8"
        >
          <span>
            <span className="block font-display text-3xl uppercase tracking-tight tablet:text-4xl">
              {mode.label}
            </span>
            <span className="mt-2 block text-sm text-muted">{mode.description}</span>
          </span>
          <span aria-hidden="true" className="text-xl">↗</span>
        </Link>
      ))}
    </nav>
  );
}
