# 🏙️ CivicTrack
### Smart Public Complaint Reporting & Resolution Platform

<p align="center">
  <strong>Building better communities through digital civic engagement.</strong>
  <br />
  A full-stack web application that empowers citizens to report local civic issues and track their resolution.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Project-Academic%20Capstone-blue?style=for-the-badge" alt="Academic Capstone" />
  <img src="https://img.shields.io/badge/SDG-11-green?style=for-the-badge" alt="SDG 11" />
  <img src="https://img.shields.io/badge/Status-Developed-success?style=for-the-badge" alt="Developed" />
</p>

---

## 🌍 About the Project

CivicTrack is a web-based civic complaint management platform designed to bridge the communication gap between citizens and local administration.

It enables citizens to report everyday civic problems such as potholes, garbage accumulation, damaged streetlights, water supply issues, and drainage problems.

Administrators can review complaints, manage submissions, and update resolution statuses through a dedicated dashboard.

**Our goal:** Make civic issue reporting more accessible, transparent, and organized.

### 🎯 Sustainable Development Goal

CivicTrack supports **UN Sustainable Development Goal 11 – Sustainable Cities and Communities**, which focuses on making cities inclusive, safe, resilient, and sustainable.

---

## ✨ Key Features

### 👤 Citizen Portal
- 🔐 Secure registration and login.
- 📝 Submit civic complaints with descriptions and locations.
- 📸 Upload photographs as supporting evidence.
- 📊 Personal dashboard with complaint statistics.
- 🔎 Track complaint progress using complaint IDs.
- 📋 View previously submitted complaints.

### 🛡️ Administrator Portal
- 🔒 Role-based administrator access.
- 📑 View all submitted complaints.
- 🔍 Search and filter complaints.
- 👁️ View complete complaint details and uploaded photographs.
- 🔄 Update complaint statuses.
- 📈 Monitor complaint statistics through a dashboard.

### 🔁 Complaint Status Workflow

| Status | Description |
|---|---|
| 🟡 Pending | Complaint submitted and awaiting review |
| 🔵 In Progress | Complaint is being addressed |
| 🟢 Resolved | Complaint has been resolved |

---

## 🧰 Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| API Requests | Axios |
| Image Storage | Cloudinary |
| Icons | Lucide React |
| Development Tools | VS Code, Git, GitHub |

---

## 🏗️ Project Architecture

```text
CivicTrack/
│
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       ├── layouts/
│       ├── pages/
│       ├── routes/
│       ├── App.jsx
│       └── main.jsx
│
├── server/                 # Node.js backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env                # Local environment variables
│   └── server.js
│
└── README.md
```

---

## ⚙️ Getting Started

Follow these steps to run CivicTrack locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/)
- A [Cloudinary](https://cloudinary.com/) account for image uploads.

### 1. Clone the Repository

```bash
git clone https://github.com/Smitjtandel/CivicTrack.git
cd CivicTrack
```

### 2. Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend server:

```bash
node server.js
```

### 3. Configure the Frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in your terminal by Vite.

---

## 🔐 Security & Access Control

- Passwords are securely hashed using bcryptjs.
- JWT authentication protects private API endpoints.
- Role-based authorization separates citizen and administrator access.
- Environment variables keep sensitive credentials outside source code.
- `.gitignore` excludes environment files and generated build/dependency folders.

---

## 🚀 Future Enhancements

- 📍 Map-based complaint location selection.
- 🔔 Real-time complaint status notifications.
- 📊 Advanced civic issue analytics.
- 🏛️ Integration with municipal service systems.
- 📱 Improved mobile experience.

---

## 👨‍💻 Developer

**Smit Tandel**

B.Tech – Electrical and Computer Engineering

**Project:** Lenovo BharatCares – Academic Capstone

**Domain:** Full-Stack Web Development

---

<p align="center">
  <strong>🏙️ CivicTrack — Together for cleaner, safer and better communities.</strong>
  <br />
  <sub>Built with purpose. Driven by community impact.</sub>
</p>
