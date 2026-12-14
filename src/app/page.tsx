import { brand } from "@/lib/brand";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{brand.name}</h1>
      <p className="max-w-md text-lg text-neutral-700 dark:text-neutral-300">{brand.tagline}</p>
      <p className="rounded-full border border-neutral-300 px-4 py-1 text-sm text-neutral-700 dark:border-neutral-700 dark:text-neutral-300">
        En construction
      </p>
      {brand.isProvisional && (
        <p className="text-xs text-neutral-600 dark:text-neutral-400">Nom provisoire</p>
      )}
    </main>
  );
}
