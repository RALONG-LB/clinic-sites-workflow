# Claude prompt library — private

Reusable prompts for generating clinic site content. Keep private — this library is a significant part of the production-speed advantage.

## 1. Master content prompt

Use this at Step 2 of the production workflow. Fill the brackets with data from the Step 1 briefing.

```
Contexte: je crée un site vitrine pour un cabinet médical en Algérie.

Spécialité: [dentiste / laboratoire d'analyses / gynécologue / radiologie / ...]
Ville: [Mila / Constantine / Sétif / ...]
Nom du cabinet: [...]
Nom du médecin: Dr. [...]
Années d'expérience: [...]
Services principaux (liste): [...]
Horaires (par jour): [...]
Langues: français + arabe

Génère-moi les contenus suivants, en français ET en arabe (chaque bloc dans les deux langues):

1. Un SLOGAN court (5-8 mots) qui exprime la confiance et la proximité.
2. Une page ACCUEIL de 200 mots maximum, orientée patient, avec un ton chaleureux mais professionnel. Évite le jargon médical.
3. Une page À PROPOS de 150 mots: présentation du médecin, formation, philosophie, pourquoi ce cabinet.
4. Une LISTE DES SERVICES avec pour chaque service: le nom + 1-2 phrases d'explication orientées bénéfice patient.
5. Une FAQ de 8 questions-réponses typiques: prise de rendez-vous, tarifs/remboursement, durée consultation, documents à apporter, couverture CNAS, urgences, enfants, paiement.
6. Une META DESCRIPTION SEO (150 caractères max) incluant ville + spécialité.
7. Le JSON HORAIRES au format:
   {
     "0": null,        // dimanche
     "1": ["08:00","17:00"],  // lundi
     "2": [...],
     ...
     "6": [...]
   }
   Utiliser null pour les jours fermés. Utiliser le format ["HH:MM","HH:MM"] pour les heures d'ouverture/fermeture.
8. 3 ou 4 TÉMOIGNAGES plausibles (à valider par le médecin avec de vrais patients avant publication — ne jamais publier de faux témoignages).

Ton: chaleureux, clair, respectueux. Pas de superlatifs creux ("les meilleurs", "leader"), pas d'émojis, pas de promesse médicale qui violerait le code de déontologie.
```

## 2. Service description expander

Given a one-line service name, produce two patient-facing sentences.

```
Service: [ex. "Détartrage"]

Rédige 2 phrases pour décrire ce service à un patient non spécialiste.
- Phrase 1: ce que c'est et pourquoi on en a besoin.
- Phrase 2: ce que le patient peut attendre de la consultation (durée, sensations, suites).
Ton: rassurant, factuel. Français puis arabe.
```

## 3. FAQ generator

```
Spécialité: [...]
Ville: [...]

Génère 8 questions-réponses que les patients posent souvent avant une consultation. Cible typique: patient algérien, 30-55 ans.

Inclure: prise de rendez-vous, durée consultation, remboursement CNAS, documents à apporter, urgences, enfants mineurs, paiement (espèces/CCP/BaridiMob), langue de consultation (FR/AR).

Réponses en 2-3 phrases chacune, en français puis en arabe.
```

## 4. Testimonial writer (drafts for doctor review)

```
Spécialité: [...]
Nom du médecin: Dr. [...]
Context: 3 patients satisfaits, motifs de consultation variés.

Produis 3 brouillons de témoignages (2-3 phrases chacun) que le médecin pourra proposer à de vrais patients satisfaits comme modèle.

Règle stricte: ces brouillons doivent être validés par de vrais patients qui acceptent explicitement de les signer. Ne JAMAIS publier ces brouillons tels quels comme s'ils venaient de patients réels.

Chaque brouillon: prénom + initiale + âge approximatif, motif, expérience.
```

## 5. Meta / OpenGraph / schema.org generator

```
Cabinet: [...]
Ville: [...]
Spécialité: [...]
URL: [...]
Téléphone: [...]
Adresse: [...]

Génère:
1. meta description (150 char max).
2. og:title (60 char max).
3. og:description (160 char max).
4. og:image:alt (description de l'image principale du site).
5. Un bloc JSON-LD schema.org "LocalBusiness" de type "MedicalClinic" avec: name, image, address (PostalAddress), telephone, openingHoursSpecification, geo (latitude/longitude), url.
```

## 6. Clock schedule extractor

```
Donne-moi l'horaire du cabinet au format JSON suivant:

{
  "0": null,        // dimanche — null si fermé
  "1": ["HH:MM","HH:MM"],
  "2": [...],
  "3": [...],
  "4": [...],
  "5": [...],       // vendredi
  "6": [...]        // samedi
}

Voici l'horaire en langage naturel: "[...]"

Si un jour a deux plages (matin + après-midi), utilise le format:
{"morning": ["09:00","12:00"], "afternoon": ["14:00","18:00"]}

Si Ramadan a des horaires différents, ajoute un champ "ramadan" au même format.
```

## Rules for using these prompts

1. **Always iterate** — the first output is draft. Refine with the client on WhatsApp before publishing.
2. **Doctor reviews everything** — medical content being published without doctor approval is a liability risk under Algerian professional conduct rules.
3. **Never publish invented testimonials** — use drafts only as a template to propose to real patients.
4. **Preserve Arabic** — do not translate the final Arabic output into French thinking you're being helpful. Both languages ship.
5. **Log prompt versions** — when a prompt produces consistently good output, pin the version in this file. When it produces weak output, note what you changed.
