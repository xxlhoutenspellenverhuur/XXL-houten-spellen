# XXL Houten Spellen

Website voor het huren van handgemaakte XXL houten spellen in Eindhoven (XXL Jenga, Zenuwspiraal, Houten knikkerdoolhof en Pittenzak gooien).

## Gratis hosten via GitHub Pages

1. Zet deze code in een nieuwe of bestaande GitHub-repository (op de `main` branch).
2. Ga in je repository op GitHub naar **Settings → Pages**.
3. Kies bij **Source** voor **GitHub Actions**.
4. Elke push naar `main` bouwt en publiceert de website automatisch via `.github/workflows/deploy-pages.yml`.

## Lokaal ontwikkelen

```bash
npm install
npm run dev
```

Statische build maken:

```bash
npm run build
```
