import Link from "next/link";
import { VARIANTS } from "./_components/variants";

export default function StyleguideIndex() {
  return (
    <main className="mx-auto grid w-full max-w-3xl gap-6 px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Styleguide : trois directions</h1>
      <p className="text-muted-foreground">
        Les mêmes composants dans trois styles. Choisissez-en un, ou un mélange (par exemple les titres de l’une et
        les couleurs de l’autre).
      </p>
      <ul className="grid gap-3">
        {Object.entries(VARIANTS).map(([key, v]) => (
          <li key={key}>
            <Link
              href={`/styleguide/${key}`}
              className="grid gap-1 rounded-xl border border-border p-5 hover:bg-accent"
            >
              <span className="font-semibold">
                {v.number}. {v.name}
              </span>
              <span className="text-sm text-muted-foreground">{v.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
