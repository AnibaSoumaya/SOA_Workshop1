# Gestion UE Étudiant - Frontend

## Configuration

### 1. URL du Backend

L'application est configurée pour se connecter au backend sur `http://localhost:8080`.

Si votre backend s'exécute sur un port différent, modifiez le fichier [src/app/services/api.service.ts](src/app/services/api.service.ts) à la ligne :

```typescript
private apiUrl = 'http://localhost:8080/Gestion_UE_VF-1.0-SNAPSHOT/api';
```

### 2. Installation des dépendances

```bash
npm install
```

### 3. Lancement du serveur de développement

```bash
npm start
```

ou

```bash
ng serve
```

L'application sera accessible sur `http://localhost:4200`

## Fonctionnalités

### Gestion des Unités d'Enseignement (UE)
- **Liste des UE** : Affichage de toutes les UE avec leurs détails
- **Créer une UE** : Ajouter une nouvelle UE
- **Modifier une UE** : Mettre à jour les informations d'une UE
- **Supprimer une UE** : Supprimer une UE

### Gestion des Modules
- **Liste des Modules** : Affichage de tous les modules
- **Créer un Module** : Ajouter un nouveau module
- **Modifier un Module** : Mettre à jour les informations d'un module
- **Supprimer un Module** : Supprimer un module

## Structure du projet

```
src/
├── app/
│   ├── models/                    # Interfaces TypeScript
│   │   ├── unite-enseignement.model.ts
│   │   ├── module.model.ts
│   │   └── index.ts
│   ├── services/
│   │   └── api.service.ts         # Service HTTP pour communiquer avec le backend
│   ├── components/
│   │   ├── unite-enseignement-list/
│   │   ├── unite-enseignement-form/
│   │   ├── module-list/
│   │   └── module-form/
│   ├── app.ts                     # Composant racine
│   ├── app.html
│   ├── app.css
│   ├── app-module.ts              # Module principal
│   └── app-routing-module.ts      # Configuration du routing
├── main.ts
└── index.html
```

## Points Important

- **CORS** : Assurez-vous que le backend autorise les requêtes CORS du frontend
- **Port** : L'application s'exécute par défaut sur le port 4200
- **Backend** : Le backend doit s'exécuter sur le port 8080 (par défaut)

## Troubleshooting

### Erreur de CORS
Si vous recevez une erreur CORS, vérifiez que votre backend inclut les en-têtes CORS appropriés.

Pour Jersey/JAX-RS, vous pouvez ajouter un filtre CORS ou configurer les en-têtes dans les réponses.

### Erreur "Cannot GET /"
Assurez-vous que le serveur de développement Angular s'exécute correctement avec `npm start`.

## APIs Disponibles

### Unités d'Enseignement
- `GET /ue/all` - Récupère toutes les UE
- `POST /ue` - Crée une nouvelle UE
- `PUT /ue/{code}` - Met à jour une UE
- `DELETE /ue/{code}` - Supprime une UE

### Modules
- `GET /mdl/list` - Récupère tous les modules
- `GET /mdl/list/{matricule}` - Récupère un module par matricule
- `POST /mdl/add` - Crée un nouveau module
- `PUT /mdl/update/{matricule}` - Met à jour un module
- `DELETE /mdl/list/{matricule}` - Supprime un module
