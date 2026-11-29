# Pâtisserie Yassmine

Site Next.js pour une pâtisserie à Casablanca. L’accueil comporte six sections. Les quatre pages sont Accueil, La carte, Notre maison et Contact.

## Ouvrir le site sur ce PC

Double-cliquez sur `Lancer-le-site.cmd` ou ouvrez [localhost:3100](http://localhost:3100). Si vous copiez le projet sur un autre PC, installez Node.js 20.9 ou plus récent et les dépendances avec `pnpm install` (ou `npm install`), puis lancez `pnpm dev --port 3100` (ou `npm run dev -- --port 3100`).

## Activer l’envoi par Gmail

1. Dans votre compte Google, activez la validation en deux étapes et créez un [mot de passe d’application](https://myaccount.google.com/apppasswords).
2. Si nécessaire, copiez `.env.example` dans `.env.local`. Indiquez votre adresse Gmail dans `GMAIL_USER` et le mot de passe d’application dans `GMAIL_APP_PASSWORD`. Renseignez `MAIL_TO` pour recevoir les messages à une autre adresse. Les deux formulaires utilisent la même configuration.
3. Rechargez la page, puis essayez un envoi depuis Contact. Si vous utilisez un serveur en mode production, redémarrez-le après avoir enregistré le fichier.

Le fichier `.env.local` contient aussi le numéro, l’adresse et les horaires affichés. L’adresse est fictive et les prix sont des propositions modifiables dans `lib/menu.js`.

## Héberger le site

La [boutique sur GitHub Pages](https://dins81399-oss.github.io/patisserie-yassmine/boutique/) propose les commandes et les messages via WhatsApp. Pour reconstruire cette version, lancez `pnpm build:pages`, puis publiez le contenu du dossier `out` indiqué dans le dossier public `boutique/` du dépôt.

Importez ce dépôt dans un hébergeur compatible avec Next.js et ses routes serveur, par exemple Vercel. Ajoutez les variables de production `GMAIL_USER`, `GMAIL_APP_PASSWORD` et, si besoin, `MAIL_TO` dans les réglages du projet. Enregistrez le mot de passe d’application comme secret.
