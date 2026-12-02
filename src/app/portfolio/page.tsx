import type { Metadata } from "next";

export const metadata: Metadata = { title: "Portfolio — Agence IA" };

// Ajouter ici les vraies realisations (avec l'accord des clients). Aucune reference inventee.
const projets: { titre: string; resume: string; outils: string[] }[] = [
  {
    titre: "[Projet de démonstration] Assistant documentaire",
    resume: "Recherche dans des PDF et documents scannés (OCR), réponses sourcées.",
    outils: ["LangGraph", "Qdrant", "OCR", "LiteLLM"],
  },
  {
    titre: "[Projet de démonstration] Suivi des prospects",
    resume: "Formulaire → CRM → rendez-vous automatique, avec relances.",
    outils: ["n8n", "Twenty", "Cal.com"],
  },
];

export default function Portfolio() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-3xl font-semibold">Portfolio</h1>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projets.map((p) => (
          <article key={p.titre} className="rounded-2xl border border-black/10 p-6 dark:border-white/10">
            <h2 className="font-semibold">{p.titre}</h2>
            <p className="mt-2 opacity-80">{p.resume}</p>
            <ul className="mt-4 flex flex-wrap gap-2 text-xs">
              {p.outils.map((o) => (
                <li key={o} className="rounded-full bg-black/5 px-3 py-1 dark:bg-white/10">{o}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
