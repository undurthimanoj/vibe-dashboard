# 🚀 The Vibe Dashboard

The Vibe Dashboard is a mini full-stack application that connects a REST API backend to a modern, responsive frontend built using Next.js and Tailwind CSS.

This project demonstrates clean backend–frontend integration, search functionality, structured architecture, and attention to UI neatness.

---

## 🛠 Tech Stack

### Backend
- Node.js
- Express.js
- REST API
- Search query support

### Frontend
- Next.js (App Router)
- Tailwind CSS
- Responsive Design
- Dynamic Routing

---

##  Features

- GET `/api/items` endpoint
- Search functionality using query parameter (`?search=`)
- Responsive and modern UI
- Dynamic product detail page
- Clean component structure
- Full-stack integration



## 📦 Project Structure


vibe-dashboard
│
├── backend
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── app
│   ├── public
│   └── package.json
│
└── README.md
```


##  How to Run the Project Locally

### Clone the Repository

```bash
git clone https://github.com/undurthimanoj/vibe-dashboard.git
cd vibe-dashboard
```

---

###  Start the Backend

```bash
cd backend
npm install
npm start
```

Backend runs on:
```
http://localhost:5000
```

---

###  Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
```
http://localhost:3000
```

---

##  API Example

```
GET http://localhost:5000/api/items
GET http://localhost:5000/api/items?search=iphone
```

---

##  Purpose of the Task

This project focuses on:

- Designing a clean REST API
- Connecting frontend with backend
- Implementing search functionality
- Building a neat, responsive UI
- Demonstrating structured full-stack architecture

---

##  Author

Manoj  
GitHub: https://github.com/undurthimanoj
