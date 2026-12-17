# DevTrack – Full Stack Team Project & Issue Tracker

DevTrack is a full-stack web application designed to help teams organize projects, manage tasks, and track task progress efficiently. It provides a simple dashboard where users can create, update, view, and delete tasks.

## 🚀 Features

- **User Authentication:** User registration and login using JWT authentication.
- **Task Management:** Create, view, update, and delete tasks.
- **Task Status Tracking:** Organize tasks by status, such as To Do, In Progress, and Done.
- **Dashboard:** View and manage tasks in one place.
- **Database Integration:** Store user and task information using MongoDB.
- **Responsive Interface:** React-based frontend for a user-friendly experience.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- REST API
- JWT Authentication

**Database**
- MongoDB
- Mongoose

## 📁 Project Structure

```text
DevTrack/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/munishaj276-coder/DevTrack-FullStack.git
cd DevTrack-FullStack
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/devtrack
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

### 4. Open the Application

Visit:

```text
http://localhost:5173
```

Make sure MongoDB is running before starting the backend.

## 🧪 Testing the Application

1. Register a new user account.
2. Log in using your credentials.
3. Create a new task.
4. Update the task status.
5. Delete a task.
6. Refresh the page and verify that the task data is retained.

## 🔐 Environment Variables

Do not upload your `.env` file to GitHub. Keep database credentials and secret keys private.

## 🎯 Project Objective

The main objective of DevTrack is to simplify task organization and project progress tracking through a centralized web application built using modern full-stack technologies.

## 👩‍💻 Developer

**Muneeswari J**

- GitHub: [munishaj276-coder](https://github.com/munishaj276-coder)
- LinkedIn: [Muneeswari J](https://linkedin.com/in/muneeswari-j-a2a78027b)

---

⭐ If you find this project useful, consider giving it a star!
