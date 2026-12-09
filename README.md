# IntelliDesk AI

AI-assisted IT helpdesk MVP built with Java 17, Spring Boot, React, Vite and MySQL.

## Features
- Dashboard with ticket counts
- Create, edit, delete and filter support tickets
- AI-assisted category and priority suggestions
- AI troubleshooting assistant
- Gemini integration when `GEMINI_API_KEY` is configured
- Rule-based fallback when no Gemini key is configured

## Requirements
JDK 17+, Maven 3.9+, Node.js 20+, MySQL 8+.

## Database
```sql
CREATE DATABASE intellidesk_ai;
```
Default local DB credentials are `root` / `root`. Change them in `backend/src/main/resources/application.properties` or set `DB_USERNAME` and `DB_PASSWORD`.

## Run backend
```bash
cd backend
mvn spring-boot:run
```
API: http://localhost:8080/api/health

## Run frontend (second terminal)
```bash
cd frontend
npm install
npm run dev
```
UI: http://localhost:5173

Optional environment variables:
- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `GEMINI_API_KEY`
- `GEMINI_MODEL` (default `gemini-2.5-flash`)

Do not commit API keys or passwords. The MVP does not yet include authentication, role-based access, PDF/RAG, or production deployment; add and test these before claiming them.

## API
- `GET /api/tickets`
- `GET /api/tickets/{id}`
- `POST /api/tickets`
- `PUT /api/tickets/{id}`
- `DELETE /api/tickets/{id}`
- `GET /api/tickets/stats`
- `POST /api/ai/analyze`
- `POST /api/ai/chat`

## Publish to GitHub
```bash
git init
git add .
git commit -m "Build IntelliDesk AI helpdesk MVP"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/IntelliDesk-AI.git
git push -u origin main
```
