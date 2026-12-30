# AMESE SI

Système d'information du Comité Projet AMESE : projets, missions, membres,
évaluations, classement, évaluation 360° et capitalisation.

| Partie | Technologies |
|---|---|
| Backend | Java 21, Spring Boot 3.5, Spring Security (JWT), JPA |
| Base de données | PostgreSQL |
| Frontend | React 19, Vite, Material UI, Recharts |
| Hébergement | Railway (backend), Vercel (frontend) |

## Installation locale (Windows)

Prérequis : JDK 21, Node.js 22, PostgreSQL (ou Docker Desktop).

1. Copier `.env.example` en `.env`, puis y renseigner le mot de passe PostgreSQL
   et le compte administrateur initial.
2. Créer la base `amese_db` dans pgAdmin, ou lancer `docker compose up -d`.
3. Backend, à la racine du projet : `.\mvnw.cmd spring-boot:run`
4. Frontend, dans un second terminal :

   ```
   cd frontend
   npm install
   npm run dev
   ```

5. Ouvrir http://localhost:5173 et se connecter avec le compte administrateur du `.env`.

Le compte administrateur n'est créé que si la base n'en contient aucun. Les autres
comptes se créent depuis la page **Membres**.

## Variables de production

| Variable | Où | Rôle |
|---|---|---|
| `SPRING_PROFILES_ACTIVE` | Railway | `prod` |
| `SPRING_DATASOURCE_URL` | Railway | URL JDBC PostgreSQL |
| `SPRING_DATASOURCE_USERNAME` / `SPRING_DATASOURCE_PASSWORD` | Railway | Accès à la base |
| `APP_JWT_SECRET` | Railway | Clé aléatoire en Base64, 64 octets, propre à la production |
| `APP_CORS_ALLOWED_ORIGINS` | Railway | Facultatif, origines séparées par des virgules |
| `APP_ADMIN_EMAIL` / `APP_ADMIN_PASSWORD` | Railway | Facultatif, premier administrateur |
| `VITE_API_URL` | Vercel | Facultatif, remplace `frontend/.env.production` |