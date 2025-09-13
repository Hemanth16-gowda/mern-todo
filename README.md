name: "MERN Todo App"

description: |
  A full-stack MERN (MongoDB, Express, React, Node.js) application.  
  It allows users to register, log in, and manage their tasks with authentication.  

repository: "https://github.com/Hemanth16-gowda/mern-todo.git"

features: |
  - User Registration & Login (JWT-based authentication)  
  - Email & password validation with error messages  
  - Show/hide password toggle with eye icon 👁️  
  - Add, update, toggle, and delete tasks  
  - Tasks stored in MongoDB (per user)  
  - Persistent login using localStorage  
  - RESTful backend with Express & MongoDB  

tech_stack: |
  - **Frontend:** React, React Router, React Icons  
  - **Backend:** Node.js, Express.js  
  - **Database:** MongoDB + Mongoose  
  - **Authentication:** JWT  

project_structure: |
  mern-todo/
  │── backend/          # Express + MongoDB API
  │   ├── models/       # Mongoose models
  │   ├── routes/       # Express routes
  │   ├── controllers/  # Route controllers
  │   ├── config/       # DB connection, etc.
  │   ├── .env          # Environment variables
  │   └── index.js      # Entry point
  │
  │── frontend/         # React app
  │   ├── src/
  │   │   ├── components/  # Auth, TaskForm, TaskList, TaskItem, etc.
  │   │   ├── api.js       # API helper
  │   │   └── App.js
  │   └── package.json
  │
  └── README.md

installation: |
  ### 1. Clone the Repository
  ```bash
  git clone https://github.com/Hemanth16-gowda/mern-todo.git
  cd mern-todo
