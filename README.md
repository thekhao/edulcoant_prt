# 🍬 Le monde des édulcorants

Un mini-site web **interactif, ludique et coloré** pour comprendre les édulcorants : ce qu'ils sont, leurs types, leurs fonctions, leur effet sur les dents et la santé, et comment ils sont fabriqués.

> 100 % HTML / CSS / JavaScript **vanilla** — aucune dépendance, aucun build, aucun tracker.

## ✨ Fonctionnalités

- **Fiches cliquables** avec filtres (naturel / polyol / artificiel) et recherche
- **Quiz** vrai/faux avec score et message personnalisé
- **Comparateur** de deux édulcorants côte à côte (barres visuelles + synthèse auto)
- **Mythes vs réalités** sur les caries et la santé (cartes retournables)
- **Schémas de fabrication** étape par étape
- Responsive (mobile / tablette / desktop) et accessible (clavier, focus, contrastes)

## 📁 Structure

```
edulcorants/
├── index.html          # page principale
├── css/
│   └── style.css       # design system + thème coloré
├── js/
│   ├── data.js         # base de données des édulcorants (source unique)
│   ├── cards.js        # fiches + filtres + modale
│   ├── quiz.js         # logique du quiz
│   ├── compare.js      # comparateur
│   └── main.js         # mythes, fabrication, animations
├── .nojekyll           # désactive Jekyll sur GitHub Pages
└── README.md
```

## ➕ Ajouter un édulcorant

Ouvre `js/data.js`, copie un objet existant dans le tableau `EDULCORANTS`, et modifie les champs. Les fiches, le quiz et le comparateur se mettent à jour automatiquement.

## 🚀 Déploiement sur GitHub Pages

1. Pousse les fichiers sur la branche `main` du dépôt.
2. Va dans **Settings → Pages**.
3. Choisis la source **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Après une minute, ton site est en ligne à l'adresse `https://<utilisateur>.github.io/<dépôt>/`.

En local, ouvre simplement `index.html` dans un navigateur, ou lance un petit serveur :

```bash
python3 -m http.server 8000
# puis ouvre http://localhost:8000
```

## ⚠️ Avertissement

Ce site a un but **informatif et pédagogique**. Il ne remplace pas l'avis d'un professionnel de santé. Les données (DJA, classifications) s'appuient sur les avis des agences sanitaires (EFSA, OMS) et peuvent évoluer.
