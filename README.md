# 🚀 Event-Driven Notification Engine

Enterprise-grade event-driven notification system for financial services.

Built using Node.js, RabbitMQ, PostgreSQL, React, Socket.IO, and Docker.

---

## ✨ Features

- 🐇 RabbitMQ-based asynchronous event processing
- 🔔 Real-time notifications with Socket.IO
- ⚙️ User notification preferences management
- 📵 DND compliance rules
- 🌙 Quiet hours support
- 📈 Daily frequency capping
- 🔁 Retry mechanism
- ☠️ Dead Letter Queue (DLQ)
- 📊 Analytics dashboard
- ❤️ Health check endpoint
- 🐳 Fully Dockerized deployment

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- RabbitMQ
- Socket.IO

### Frontend
- React
- Vite
- Tailwind CSS
- Axios

### DevOps
- Docker
- Docker Compose
- WSL2

---

## 🏗️ Architecture

```text
Producer
   ↓
RabbitMQ Exchange
   ↓
SMS Queue
   ↓
Consumer Worker
   ↓
Notification Service
   ├── Frequency Cap
   ├── DND Rules
   ├── Quiet Hours
   └── Templates
   ↓
PostgreSQL
   ↓
Socket.IO
   ↓
React Dashboard
```

---

## 🚀 Running Locally

```bash
npm install
npm run dev
```

---

## 🐳 Running with Docker

```bash
docker compose up --build
```

### Services

| Service | Port |
|----------|------|
| Frontend | 5173 |
| Backend | 5000 |
| PostgreSQL | 5432 |
| RabbitMQ | 5672 |
| RabbitMQ Management UI | 15672 |

---

## ❤️ Health Check

```bash
curl http://localhost:5000/api/health
```

### Response

```json
{
  "status": "UP",
  "service": "Event-Driven Notification Engine"
}
```

---

## 📊 Core Functionalities

- Transaction Debit Notifications
- Real-time Dashboard Updates
- Notification Analytics
- User Preference Management
- Retry Queues
- Dead Letter Queues
- Dockerized Deployment

---

