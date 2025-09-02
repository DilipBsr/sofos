
# 🍴 Smart Food Ordering System

A full-stack web application that allows users to browse menus, place food orders, and track their order status in real time.  
This project is built using **React.js** for the frontend and **Spring Boot** for the backend, with REST APIs for seamless communication.  

---

## 🚀 Features

- 🔑 **User Authentication** (Sign up / Login / JWT-based security)  
- 📋 **Browse Menu** with categories and item details  
- 🛒 **Add to Cart & Place Orders** with quantity management  
- 💳 **Payment Integration** (Cash on Delivery / Online Payment – optional)  
- 📦 **Order Tracking** (Pending → Confirmed → Delivered)  
- 🛠️ **Admin Dashboard** to manage food items, categories, and orders  
- 🔍 **Search & Filter** options for food items  
- 📱 **Responsive UI** for desktop and mobile  

---

## 🏗️ Tech Stack

### Frontend (React)  
- ⚛️ React.js with Hooks & Context API / Redux (state management)  
- 🎨 Tailwind CSS / Bootstrap (UI styling)  
- 🌐 Axios (API communication)  
- 🔄 React Router (routing)  

### Backend (Spring Boot)  
- ☕ Spring Boot (REST APIs)  
- 🛢️ MySQL / PostgreSQL (database)  
- 🔒 Spring Security with JWT (authentication & authorization)  
- 📦 JPA / Hibernate (ORM)  

---

## 📂 Project Structure

```bash
smart-food-ordering-system/
│
├── backend/                # Spring Boot project
│   ├── src/main/java/...   # Backend source code
│   ├── src/main/resources/ # Configurations (application.properties)
│   └── pom.xml             # Maven dependencies
│
├── frontend/               # React project
│   ├── public/             # Public assets
│   ├── src/                # React components, pages, services
│   └── package.json        # Node dependencies
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository
```bash
git clone https://github.com/your-username/smart-food-ordering-system.git
cd smart-food-ordering-system
```

### 2️⃣ Backend Setup (Spring Boot)
```bash
cd backend
# Update application.properties with your DB credentials
mvn clean install
mvn spring-boot:run
```
Backend will run at: **http://localhost:8080**

### 3️⃣ Frontend Setup (React)
```bash
cd frontend
npm install
npm start
```
Frontend will run at: **http://localhost:3000**

---

## 🔗 API Endpoints (Sample)

| Method | Endpoint              | Description             |
|--------|-----------------------|-------------------------|
| POST   | `/api/auth/signup`    | Register new user       |
| POST   | `/api/auth/login`     | User login (JWT token)  |
| GET    | `/api/foods`          | Get all food items      |
| POST   | `/api/orders`         | Place a new order       |
| GET    | `/api/orders/{id}`    | Get order details       |
| PUT    | `/api/orders/{id}`    | Update order status     |

---

## 📸 Screenshots

<img width="1023" height="895" alt="image" src="https://github.com/user-attachments/assets/8d44d2c5-aeeb-4f47-963c-c5ae60fb7eda" />



## 📌 Future Enhancements

- 📲 Mobile App Integration  
- 🤖 AI-based food recommendations  
- 📦 Real-time order tracking with WebSockets  
- 🌍 Multi-language & multi-currency support  

---

## 👨‍💻 Contributors

- **Bhola Shankar** – Front-end
- **Karan** – Backend  
- **Harshvardhan Roy** – Database
---

