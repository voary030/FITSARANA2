# Guide d'utilisation - Déstockage en masse par catégorie

## Accès à la fonctionnalité

### Via le menu

1. Connectez-vous en tant qu'administrateur
2. Naviguez vers **Stock** dans le menu latéral
3. Cliquez sur **Déstockage en masse**

### Via l'URL

- Route : `/stocks/bulk-unstock`
- Accès protégé : authentification admin requise

## Étapes d'utilisation

### Étape 1 : Saisie du formulaire

1. **Sélectionner une catégorie** dans la liste déroulante
   - Toutes les catégories disponibles sont affichées
2. **Entrer la quantité à retirer**
   - Valeur numérique positive
   - La quantité sera appliquée à CHAQUE produit de la catégorie
   - Si un produit n'a pas assez de stock, seul le stock disponible sera retiré

3. **Cliquer sur "Valider"**
   - Le système traitera tous les produits
   - Les déclinaisons (combinaisons) seront traitées individuellement

### Étape 2 : Résumé de l'opération

Après validation, vous verrez un résumé détaillé avec :

#### Indicateurs principaux

- **Catégorie** : Nom de la catégorie traitée
- **Nombre de produits** : Nombre total d'articles (produits + déclinaisons)
- **Quantité demandée** : Quantité à retirer par article
- **Total théorique** : Nombre de produits × quantité demandée
- **Total réellement retiré** : Somme exacte des quantités retirées

#### Tableau détaillé

Pour chaque produit/déclinaison :

- Nom du produit
- Déclinaison (affichée si présente)
- Stock avant l'opération
- Quantité demandée
- Quantité réellement retirée (peut être moins que demandé)
- Stock après l'opération

## Exemples d'utilisation

### Exemple 1 : Catégorie simple sans déclinaisons

**Configuration**

- Catégorie : "T-shirts"
- Produits : T-shirt rouge (20), T-shirt bleu (15)
- Quantité à retirer : 5

**Résultat**

```
Produit                Stock avant  Demandé  Retiré  Stock après
T-shirt rouge          20           5        5       15
T-shirt bleu           15           5        5       10

Total théorique = 2 × 5 = 10
Total réellement retiré = 5 + 5 = 10
```

### Exemple 2 : Catégorie avec déclinaisons

**Configuration**

- Catégorie : "Pantalons"
- Produit : Pantalon (avec 3 tailles)
  - Taille S : 8 unités
  - Taille M : 12 unités
  - Taille L : 5 unités
- Quantité à retirer : 6

**Résultat**

```
Produit      Déclinaison  Stock avant  Demandé  Retiré  Stock après
Pantalon     Taille S     8            6        6       2
Pantalon     Taille M     12           6        6       6
Pantalon     Taille L     5            6        5       0

Total théorique = 3 × 6 = 18
Total réellement retiré = 6 + 6 + 5 = 17
```

### Exemple 3 : Stock insuffisant

**Configuration**

- Catégorie : "Chaussures"
- Produits : Chaussure A (3), Chaussure B (0)
- Quantité à retirer : 5

**Résultat**

```
Produit          Stock avant  Demandé  Retiré  Stock après
Chaussure A      3            5        3       0
Chaussure B      0            5        0       0

Total théorique = 2 × 5 = 10
Total réellement retiré = 3 + 0 = 3
```

## Points importants

### ✅ Fonctionnement correct

- Les quantités ne deviennent **jamais négatives**
- Les **déclinaisons sont traitées indépendamment**
- Chaque mouvement de stock est **enregistré et traçable**
- L'opération est **horodatée** avec l'ID employé
- La raison du mouvement est définie comme "Déstockage manuel"

### ⚠️ À connaître

- La quantité demandée s'applique à **chaque produit/déclinaison**
- Un produit **sans déclinaison est traité comme principal**
- Un produit **avec déclinaisons ne traite que les déclinaisons**
- Les sous-catégories ne sont **pas incluses** (seule la catégorie exacte est traitée)

### 🔒 Accès et sécurité

- Authentification admin **obligatoire**
- Seuls les administrateurs connectés peuvent accéder
- Chaque opération est tracée avec l'ID de l'employé connecté

## Résolution de problèmes

### Formulaire désactivé

- Vérifiez que vous êtes connecté en tant qu'administrateur
- Rechargez la page si nécessaire

### Aucun produit trouvé

- La catégorie sélectionnée peut être vide
- Vérifiez que les produits ont l'id_category_default défini

### Stock non modifié

- Vérifiez le tableau de résumé pour voir les quantités réellement retirées
- Si la colonne "Quantité retirée" est 0, le produit n'avait pas de stock

## Suivi des opérations

Les mouvements de stock créés par le déstockage en masse peuvent être consultés dans :

- **Gestion des stocks** : Section historique
- **Évolution journalière** : Pour les tendances
- **API Stock Movements** : Pour analyse détaillée

Raison du mouvement : `3` (Déstockage manuel)
