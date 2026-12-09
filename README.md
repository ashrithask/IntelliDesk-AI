# IntelliDesk AI – AI-Powered IT Helpdesk Management System

IntelliDesk AI is a full-stack IT Helpdesk Management System built to simplify IT support ticket management. It combines a React frontend, Spring Boot backend, MySQL database, and Google Gemini AI integration to assist with issue analysis and technical troubleshooting.

## Features

- **Dashboard:** View ticket statistics and monitor support requests.
- **Ticket Management:** Create, view, update, delete, and filter support tickets.
- **AI-Assisted Issue Analysis:** Get category, priority, and troubleshooting suggestions through the issue analysis feature.
- **AI Troubleshooting Assistant:** Interact with an AI assistant for technical troubleshooting guidance.
- **Gemini AI Integration:** Connect to Google's Gemini API for AI-powered assistance.
- **Rule-Based Fallback:** Provides local rule-based analysis when Gemini AI is unavailable.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios

**Backend**
- Java 17
- Spring Boot 3.4.4
- Spring Web
- Spring Data JPA
- Hibernate
- Maven

**Database and AI**
- MySQL 8+
- Google Gemini API

## Project Structure

```text
IntelliDesk-AI/
├── backend/
│   ├── src/main/java/com/intellidesk/
│   │   ├── ai/
│   │   ├── common/
│   │   ├── config/
│   │   └── ticket/
│   ├── src/main/resources/
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Requirements

- JDK 17 or later
- Apache Maven 3.9+
- Node.js 20+
- MySQL 8+

## Database Setup

Create the MySQL database:

```sql
CREATE DATABASE intellidesk_ai;
```

The application uses environment variables for database credentials.

## Environment Configuration

The backend supports the following environment variables:

| Variable | Description |
|---|---|
| DB_URL | MySQL connection URL |
| DB_USERNAME | MySQL username |
| DB_PASSWORD | MySQL password |
| GEMINI_API_KEY | Google Gemini API key |
| GEMINI_MODEL | Gemini model name |

Default Gemini model: `gemini-3.5-flash-lite`

### Windows CMD Configuration

Set your environment variables in the backend terminal:

```cmd
set "DB_USERNAME=root"
set "DB_PASSWORD=your_mysql_password"
set "GEMINI_API_KEY=your_gemini_api_key"
set "GEMINI_MODEL=gemini-3.5-flash-lite"
```

Replace the example credentials with your own values.

**Important:** Never upload database passwords or API keys to GitHub.

## How to Run the Application

### 1. Run the Backend

Open a terminal in the project directory:

```cmd
cd backend
```

Set the environment variables described above, then execute:

```cmd
mvn spring-boot:run
```

Backend URL:

`http://localhost:8080`

Health check:

`http://localhost:8080/api/health`

### 2. Run the Frontend

Open a second terminal:

```cmd
cd frontend
```

Install dependencies:

```cmd
npm install
```

Start the development server:

```cmd
npm run dev
```

Open the local URL displayed in the terminal.

## REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tickets` | Retrieve all tickets |
| GET | `/api/tickets/{id}` | Retrieve a ticket by ID |
| POST | `/api/tickets` | Create a ticket |
| PUT | `/api/tickets/{id}` | Update a ticket |
| DELETE | `/api/tickets/{id}` | Delete a ticket |
| GET | `/api/tickets/stats` | Retrieve ticket statistics |
| POST | `/api/ai/analyze` | Analyze an IT issue |
| POST | `/api/ai/chat` | Interact with the AI assistant |

## Future Enhancements

- User authentication and role-based access control.
- Email notifications for ticket updates.
- Advanced reporting and analytics.
- Cloud deployment.

## Author

**Ashritha S K**

GitHub: [ashrithask](https://github.com/ashrithask)

Project Repository: [IntelliDesk AI](https://github.com/ashrithask/IntelliDesk-AI)
