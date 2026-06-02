# 🎫 Event Registration App

A full-stack web application designed to manage event registrations efficiently. This project features a modern responsive frontend, a robust Node.js backend, and a MySQL database.

## 🛠 Tech Stack

- **Frontend:** [React.js](https://reactjs.org/) (built with [Vite](https://vitejs.dev/))
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Backend:** [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- **Database:** [MySQL](https://www.mysql.com/)

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### 1. Database Configuration

Before running the application, you need to set up the MySQL database.

1.  Open your terminal and log in to your MySQL server:
    ```bash
    mysql -u root -p
    ```
2.  Enter your password when prompted.
3.  Once logged in, execute the SQL commands found in the `event.sql` file located in the root directory to create the database and required tables.

### 2. Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install the necessary dependencies:
    ```bash
    npm install
    ```
3.  Start the backend server:
    ```bash
    node index.js
    ```

### 3. Frontend Setup

1.  Open a new terminal window and navigate to the frontend directory:
    ```bash
    cd eventapp
    ```
2.  Install the frontend dependencies:
    ```bash
    npm install
    ```
3.  Launch the development server:
    ```bash
    npm run dev
    ```

---

## 📂 Project Structure

```text
├── backend/            # Express.js server and API routes
│   └── index.js        # Main entry point for the backend
├── eventapp/           # React frontend application
│   ├── src/            # Components and application logic
│   └── tailwind.config.js
└── database/
    |── event.sql          # Database schema and initial data
```

## 📝 Usage
Once both the backend and frontend servers are running:

- Open your browser and go to the local address provided by Vite (usually http://localhost:5173).

- You can now register for events, and the data will be persisted in your MySQL database via the Node.js API.