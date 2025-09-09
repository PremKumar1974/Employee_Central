# 🧑‍💼 Employee Management System

A **full-stack web application** for managing employees, built with **Spring Boot (Backend)** and **React.js (Frontend)**.

This project demonstrates **CRUD operations, REST API integration, and full-stack development best practices** with a clean separation of frontend and backend.

---

## ✨ Features
- ➕ Add new employees
- 📋 View all employees
- ✏ Update employee details
- ❌ Delete employees
- 🌐 REST API with Spring Boot
- ⚡ Responsive frontend with React.js

---

## 🛠️ Tech Stack
**Frontend**: React.js, Axios, Bootstrap/Tailwind
**Backend**: Spring Boot, Spring Data JPA, Hibernate
**Database**: MySQL
**Build Tools**: Maven, npm

---

## 📂 Project Structure
```
employee-management-system/
├── backend/          # Spring Boot project
│   ├── src/
│   └── pom.xml
├── frontend/         # React project
│   ├── src/
│   └── package.json
└── README.md         # Project documentation
```



## ⚙️ Installation & Setup Guide

Follow these steps to set up the project locally:

### 🔹 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/employee-management-system.git
cd employee-management-system
```

🔹 2. Backend Setup (Spring Boot)
Navigate to the backend folder:

```
cd backend
```
Create a MySQL database:

```
CREATE DATABASE employee_db;
Update application.properties:
```
```
spring.datasource.url=jdbc\:mysql://localhost:3306/employee_db
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD
spring.jpa.hibernate.ddl-auto=update
```
Run the backend:

```
mvn spring-boot\:run
👉 Backend will run at: http://localhost:8080
```
🔹 3. Frontend Setup (React)
Open a new terminal and navigate to the frontend folder:

```
cd ../frontend
```
Install dependencies:
```

npm install
```
Start the frontend:

```
npm start
```
👉 Frontend will run at: http://localhost:3000

🔗 API Endpoints


## 🔗 API Endpoints

- **GET** `/api/employees`
  Get all employees

- **GET** `/api/employees/{id}`
  Get employee by ID

- **POST** `/api/employees`
  Add new employee

- **PUT** `/api/employees/{id}`
  Update employee

- **DELETE** `/api/employees/{id}`
  Delete employee

## 👨‍💻 Author

**Prem Kumar**
📧premkumarsathyavedu@gmail.com
🌐 https://github.com/PremKumar1974


⭐ Contribute
If you find this project helpful, don’t forget to star the repo ⭐ and share feedback!
