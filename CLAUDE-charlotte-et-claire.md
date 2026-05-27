# CLAUDE.md — Mockup: Charlotte et Claire

## Контекст проєкту
Landing page-макет для потенційного клієнта Charlotte et Claire — atelier de tapisserie d'ameublement et décoration intérieure à Nîmes.
Поточний сайт: Wix застарілий — не відповідає рівню їхніх робіт і їхній Instagram-присутності.
Мета: показати сайт на рівні leur savoir-faire — luxe artisanal, décoration intérieure premium.
Фото: Unsplash (fauteuils restaurés, tissus, atelier artisanal, intérieur design, rideaux sur mesure).

## Хто вони
- **Charlotte et Claire** — tapissières décораtrices à Nîmes
- Atelier : 26 rue de l'Agau, 30000 Nîmes
- Tél : 09 84 08 04 31
- Email : charlotteetclaire@gmail.com
- Instagram : @charlotteetclaire (actif, belle présentation)
- Facebook, Houzz
- Éditeurs partenaires : Maison Thévenon, Casali Tissus, Jabanstoetz, Piel SA, Pierre Frey, Samuel & Sons, Passementeries IDF, Houles, Vano

## Ce qu'elles font

### Prestations principales
- **Réfection de mobilier** — canapés, fauteuils, chaises, banquettes, chauffeuses (mobilier de style et contemporain)
- **Confection sur mesure** — coussins, housses, rideaux, voilages
- **Décors et tentures murales** — création sur mesure
- **Restauration complète** — carcasse + garnissage + tissu
- **Espace Pro** — hôtels, restaurants, professionnels de la déco
- **Création/Vente** — pièces uniques à l'atelier

### Spécialités tissu
- Tissus Aquaclean (résistant aux taches)
- Anti-griffes (chats, chiens)
- Tissus d'extérieur
- Collections grandes maisons (Pierre Frey, Casali, Thévenon...)

### Particularités
- Devis gratuit en 48h
- Déplacements en région
- Tarifs compétitifs

## Естетичний напрямок
**Artisanat de luxe parisien installé à Nîmes** — comme une maison de décoration sur le Rive Gauche.
Leurs travaux sur Instagram : fauteuils Voltaire, cabriolets Louis XVI, tissus Pierre Frey — c'est du haut de gamme.
Le site doit être à la hauteur de leurs réalisations.

### Палітра — luxe artisanal neutre
- Фон: blanc ivoire chaud (`#faf8f4`)
- Акцент 1: taupe foncé / grège profond (`#6b5d52`) — tissu, cuir, matière
- Акцент 2: or vieilli (`#b8965a`) — fil doré, finitions
- Texte: brun noir (`#1e1713`)
- Section dark: anthracite chaud (`#2c2420`)

### Типографіка
- Заголовки: `Cormorant Garamond` — élégance française, atelier de style
- Тіло: `Lato` — lisible, professionnel
- Google Fonts

### Настрій
Comme entrer dans un atelier parisien de décoration intérieure. Calme, raffiné, confiant.
Grandes photos de réalisations, peu de texte, beaucoup de matière et de texture.

## Структура сторінки

### 1. Hero — повноекранний
- Фото: fauteuil restauré magnifique ou atelier avec tissus (Unsplash)
- Overlay taupe très léger
- Заголовок: `"Redonnez vie à vos meubles. Sur mesure, à Nîmes."`
- Підзаголовок: `"Tapissières décораtrices · Réfection · Confection · Décoration intérieure"`
- CTA: `"Voir nos réalisations"` + `"Demander un devis"`

### 2. L'Atelier
- Texte: atelier de tapisserie d'ameublement à Nîmes, spécialisées dans la rénovation de mobilier et la confection sur mesure
- Photo atelier ou fil/tissu (Unsplash)
- Badge: `"Devis gratuit sous 48h"` + `"Déplacements en région"`

### 3. Nos Prestations — 4 grandes cartes
- 🪑 **Réfection de mobilier** — canapés, fauteuils, chaises, banquettes — du style au contemporain
- 🪟 **Rideaux & Voilages** — confection sur mesure, finitions soignées
- 🎨 **Décors sur mesure** — coussins, housses, tentures murales
- 🏢 **Espace Pro** — hôtels, restaurants, architectes d'intérieur

### 4. Nos Réalisations — galerie masonry
8-10 фото Unsplash: fauteuils restaurés, tissus, rideaux, détails couture, mobilier style
Hover: légère superposition avec le nom du tissu/finition
CTA bas: `"Voir toutes nos réalisations"`

### 5. Nos Éditeurs de tissu
Logos ou noms en grille élégante sur fond anthracite:
Maison Thévenon · Pierre Frey · Casali Tissus · Jabanstoetz · Piel SA · Samuel & Sons · Houles · Passementeries IDF · Vano
Texte: *"Nous travaillons avec les plus grandes maisons d'édition pour vous offrir un choix de tissus d'exception."*

### 6. Tarifs / Devis
- Texte: "De la recouverture simple à la restauration complète de carcasse — nous établissons un devis précis, gratuit et personnalisé sous 48h."
- Mention tissus spéciaux: Aquaclean · Anti-griffes · Extérieur
- CTA grand: `"Demander un devis gratuit"`

### 7. Contact
- Adresse: 26 rue de l'Agau, 30000 Nîmes
- Tél: 09 84 08 04 31
- Email: charlotteetclaire@gmail.com
- Formulaire: Nom, Email, Téléphone, Type de prestation, Message
- Google Maps embed

### 8. Footer
- Charlotte et Claire · Tapissières Décораtrices · Nîmes
- Instagram, Facebook, Houzz
- Copyright

## Технічні вимоги
- Next.js 14+ App Router
- Tailwind CSS
- Framer Motion — scroll reveal élégant, parallax léger sur hero
- Google Fonts: Cormorant Garamond + Lato
- Фото Unsplash via next/image:
  - Hero: fauteuil restauré luxe ou atelier tissu
  - Prestations: mobilier, rideaux, coussins, espace pro
  - Galerie: variété de réalisations artisanales
- Mobile responsive (mobile-first)
- Déploy sur Vercel

## Що НЕ робити
- Pas de couleurs vives — c'est un atelier de luxe, pas une boutique pop
- Pas de fonts sans-serif pour les titres — Cormorant obligatoire
- Pas de galerie qui ne charge pas (leur problème actuel sur Wix)
- Pas de menu surchargé — simplifier la navigation par rapport à leur 8 onglets actuels
- Pas d'Inter ou Roboto

## Argument principal pour le pitch
Leur site Wix ne reflète pas du tout la qualité de leurs réalisations.
Sur Instagram, leurs travaux sont magnifiques — fauteuils Voltaire, cabriolets Louis XVI, tissus Pierre Frey.
Sur leur site, on voit un template Wix générique qui pourrait appartenir à n'importe qui.
Un client professionnel (architecte d'intérieur, hôtel) qui cherche un tapissier et tombe sur leur site actuel ne les rappellera pas — leur Instagram est meilleur que leur site.

## Tone of voice (французький)
Sobre, précis, confiant. Comme une artisane qui sait ce qu'elle vaut.
Приклад: *"Chaque pièce est unique. Chaque tissu est choisi. Chaque finition est pensée."*

## Кінцева мета
Charlotte ou Claire ouvre le lien et dit : "Enfin un site qui ressemble à notre travail."
