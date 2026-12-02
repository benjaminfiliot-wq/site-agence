// Contenu a personnaliser : remplacer les textes entre [crochets] par les vraies informations de l'agence.
const services = [
  {
    titre: "Automatisations",
    texte: "Relier vos outils (CRM, agenda, email, formulaires) pour supprimer les tâches répétitives.",
  },
  {
    titre: "Agents IA",
    texte: "Des assistants qui répondent à partir de vos documents et déclenchent les bonnes actions.",
  },
  {
    titre: "Recherche documentaire",
    texte: "Retrouver l'information dans vos PDF, contrats et scans, y compris les documents numérisés.",
  },
];

const etapes = [
  ["1. Diagnostic", "On identifie les tâches qui coûtent le plus de temps."],
  ["2. Prototype", "Une première version testée sur vos vrais cas, en quelques jours."],
  ["3. Mise en production", "Hébergement, sauvegardes, surveillance et suivi de la qualité."],
];

export default function Accueil() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Automatisations et agents IA pour gagner du temps chaque semaine.
        </h1>
        <p className="mt-6 max-w-2xl text-lg opacity-80">
          [Phrase d&apos;accroche : à qui s&apos;adresse l&apos;agence et quel problème elle résout.]
        </p>
        <a
          href="#contact"
          className="mt-10 inline-block rounded-full bg-foreground px-6 py-3 text-background transition hover:opacity-90"
        >
          Prendre rendez-vous
        </a>
      </section>

      <section id="services" className="border-t border-black/10 dark:border-white/10">
        <div className="mx-auto grid max-w-5xl gap-8 px-6 py-20 sm:grid-cols-3">
          {services.map((s) => (
            <div key={s.titre}>
              <h2 className="text-lg font-semibold">{s.titre}</h2>
              <p className="mt-2 opacity-80">{s.texte}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-black/10 dark:border-white/10">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-2xl font-semibold">Méthode</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-3">
            {etapes.map(([titre, texte]) => (
              <li key={titre}>
                <h3 className="font-medium">{titre}</h3>
                <p className="mt-2 opacity-80">{texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="border-t border-black/10 dark:border-white/10">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="mt-4 opacity-80">
            [Lien de réservation Cal.com et adresse email de contact, à ajouter quand le serveur public sera en ligne.]
          </p>
        </div>
      </section>
    </>
  );
}
