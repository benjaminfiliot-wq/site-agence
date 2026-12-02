# site-agence

Site vitrine et portfolio de l'agence : Next.js 16 + Tailwind CSS 4, export statique (`out/`).

```powershell
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # génère le site statique dans out/
```

## À personnaliser

Les textes entre `[crochets]` dans `src/app/page.tsx` et les projets de démonstration de `src/app/portfolio/page.tsx`.
N'ajouter au portfolio que de vraies réalisations, avec l'accord des clients.

## Mise en ligne (gratuite)

- **GitHub Pages** : Settings > Pages > Source = « GitHub Actions », puis Actions > « Publier sur GitHub Pages » > Run workflow.
  Sur un compte GitHub gratuit, Pages exige un dépôt **public**.
- **Vercel** (fonctionne avec un dépôt privé) : importer le dépôt sur vercel.com, aucune configuration nécessaire.
