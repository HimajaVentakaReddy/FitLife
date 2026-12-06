# 💪 FitLife – Fitness and Gym Management System

\<p align="center">   \<img src="[https://img.shields.io/badge/Project-FitLife-b5f532?style=for-the-badge](https://img.shields.io/badge/Project-FitLife-b5f532?style=for-the-badge)" />   \<img src="[https://img.shields.io/badge/Java-Spring%20Boot-orange?style=for-the-badge&logo=java](https://img.shields.io/badge/Java-Spring%20Boot-orange?style=for-the-badge\&logo=java)" />   \<img src="[https://img.shields.io/badge/Database-PostgreSQL-blue?style=for-the-badge&logo=postgresql](https://img.shields.io/badge/Database-PostgreSQL-blue?style=for-the-badge\&logo=postgresql)" />   \<img src="[https://img.shields.io/badge/Status-Live-success?style=for-the-badge](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)" /> \</p>

\<p align="center">   \<b>A modern fitness and gym management platform designed to simplify gym operations and improve the fitness management experience.\</b> \</p>

\<p align="center">   🌐 \<a href="[https://fitlife-bwgh.netlify.app/](https://fitlife-bwgh.netlify.app/)">\<b>OPEN FITLIFE – LIVE DEMO\</b>\</a> \</p>

---

## 📌 About the Project

**FitLife** is a full-stack Fitness and Gym Management System developed to manage gym activities through a simple, modern and responsive web application.

It provides separate dashboards for administrators and members, making gym management easier and more organized.

## ✨ Features

### 🔐 Authentication

- User registration and login
- Separate Admin and Member dashboards
- Role-based page access

### 🛠️ Admin Dashboard

- Manage gym members
- Manage trainers
- Manage workout programs
- Manage memberships
- Manage payments
- Manage appointments
- Track attendance
- View dashboard information

### 🏃 Member Dashboard

- Access the member dashboard
- View trainer information
- Explore available workouts
- View payment information

## 🖥️ Technologies Used

| Technology      | Purpose                       |
| --------------- | ----------------------------- |
| HTML5           | Web page structure            |
| CSS3            | Styling and responsive design |
| JavaScript      | Frontend functionality        |
| Java            | Backend development           |
| Spring Boot     | REST API development          |
| Spring Data JPA | Database operations           |
| PostgreSQL      | Database                      |
| Maven           | Build management              |
| Netlify         | Frontend deployment           |
| Render          | Backend deployment            |
| Git & GitHub    | Version control               |

## 🏗️ Project Structure

```text
FitLife/
│
├── backend/
│   └── fitlife/
│       ├── src/
│       ├── pom.xml
│       └── Dockerfile
│
├── css/
│   ├── admin.css
│   ├── auth.css
│   ├── members.css
│   ├── trainers.css
│   ├── workouts.css
│   └── ...
│
├── js/
│   ├── auth.js
│   ├── admin.js
│   ├── members.js
│   ├── trainers.js
│   ├── workouts.js
│   └── ...
│
├── index.html
├── auth.html
├── admin-dashboard.html
├── member-dashboard.html
├── members.html
├── trainers.html
├── workouts.html
├── memberships.html
├── payments.html
├── appointments.html
├── attendance.html
│
└── README.md
```

## 🚀 Live Deployment

| Component | Platform          |
| --------- | ----------------- |
| Frontend  | Netlify           |
| Backend   | Render            |
| Database  | PostgreSQL (Neon) |

🌐 **Live Website:**
[https://fitlife-bwgh.netlify.app/](https://fitlife-bwgh.netlify.app/)

> Open the website, register a member account and log in to explore the member dashboard. The backend may take a little time to wake up if it has been idle.

## ⚙️ Run Locally

### Prerequisites

- Java 17
- PostgreSQL
- VS Code
- Git

### 1. Clone the repository

```bash
git clone https://github.com/HimajaVentakaReddy/FitLife.git
```

### 2. Open the project

```bash
cd FitLife
```

### 3. Configure the database

Create a PostgreSQL database named:

```text
fitlife_db
```

Configure your database URL, username and password in the backend environment variables or local application configuration.

### 4. Run the backend

```bash
cd backend/fitlife
```

For Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

### 5. Open the frontend

Open `index.html` using VS Code Live Server or your preferred local web server.

## 🎯 Project Objective

The main objective of FitLife is to provide a centralized platform for gym management, reduce manual work and make fitness-related information easier to access.

## 👩‍💻 Developed By

**Himaja Venkata Reddy**

Computer Science and Engineering Student

---

\<p align="center">   \<b>💚 Stay Fit. Stay Strong. Stay Healthy.\</b> \</p>

\<p align="center">   ⭐ If you like this project, consider giving this repository a star! \</p>
