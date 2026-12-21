# TaskFlow – MERN Stack Task Management Application

TaskFlow is a full-stack task management application developed using the MERN stack. It allows users to securely register, log in, create and manage tasks, track their progress, and organize their daily activities through an interactive dashboard.

## Features

### User Authentication
- User registration and login.
- Secure password hashing using bcryptjs.
- JWT-based authentication.
- Protected routes for authenticated users.

### Task Management
- Create, view, update, and delete tasks.
- Set task titles, descriptions, priorities, and due dates.
- Track task status: Pending, In Progress, and Completed.
- Search and filter tasks.

### Dashboard
- View total tasks and task status statistics.
- Monitor task completion progress.
- Identify overdue tasks and upcoming deadlines.
- View recent tasks and priority analysis.

## Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios |
| Routing | React Router |
| Icons | Lucide React |
| Development Tools | VS Code, Postman, Git, GitHub |

## Application Architecture

TaskFlow follows a client-server architecture based on the MERN stack.

```text
             USER
               |
               v
       React Frontend
        (Vite + CSS)
               |
               v
        Axios API Calls
               |
               v
       Express.js Server
               |
        JWT Authentication
               |
               v
        Route Controllers
               |
               v
       Mongoose ODM
               |
               v
          MongoDB
```

### Architecture Overview

1. **Frontend:** React handles the user interface, navigation, dashboard, and task management.
2. **Backend:** Node.js and Express.js handle API requests and application logic.
3. **Authentication:** JWT verifies users, while bcryptjs securely hashes passwords.
4. **Database:** MongoDB stores user accounts and task information using Mongoose models.
5. **API Communication:** Axios connects the React frontend with the backend APIs.

## Project Structure

```text
TaskFlow/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB or a MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Rutuja287/TaskFlow.git
cd TaskFlow
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your own configuration. Never upload your actual `.env` file or secrets to GitHub.

### 4. Start the Backend Server

For development:

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

The backend will run at:

`http://localhost:5000`

### 5. Install Frontend Dependencies

Open a second terminal:

```bash
cd TaskFlow/client
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

## API Endpoints
## Application Screenshots

### Login Page
![TaskFlow Login](screenshots/login.png)

### Dashboard
![TaskFlow Dashboard](screenshots/dashboard.png)

### Task Management
![TaskFlow Tasks](screenshots/tasks.png)

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in a user |
| GET | `/api/auth/me` | Get current user details |

### Task Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Protected endpoints require a valid JWT Bearer token.

## AI Development Experience

ChatGPT was used as an AI-powered development assistant during the development of TaskFlow.

Specific areas where AI assistance was used:

1. **Project Setup:** Guidance on organizing the MERN stack project and configuring frontend and backend environments.
2. **Authentication:** Assistance with JWT authentication, registration, login, and protected routes.
3. **Backend Development:** Support with Express APIs, MongoDB integration, and CRUD functionality.
4. **Frontend Development:** Assistance in building React components, dashboard features, and task management interfaces.
5. **Debugging:** Identifying errors, resolving integration issues, and improving application functionality.

AI assistance supported the development process, while implementation and testing were performed throughout the project.

## Future Enhancements

- Task reminders and notifications.
- Task categorization and advanced filtering.
- Calendar-based task visualization.
- Deployment for public access.

## Author

**Rutuja Dere**

GitHub: [Rutuja287](https://github.com/Rutuja287)

---

Developed as a full-stack web development project using the MERN stack.
