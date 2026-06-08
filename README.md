# 🇱🇰 Kapruka AI Shopping Agent

An AI-powered shopping assistant built for the Kapruka AI Agent Challenge.

The application allows users to search Kapruka products using natural language queries and receive structured product recommendations through a modern e-commerce style interface.

---

## 🚀 Features

### AI-Powered Product Search
- Natural language product search
- Query routing using Google Gemini
- Intelligent product discovery

### Kapruka MCP Integration
- Product search through Kapruka MCP tools
- Delivery quote support
- Structured product parsing

### Modern E-Commerce UI
- Product card layout
- Wishlist functionality
- Shopping cart functionality
- Responsive grid design
- Product detail links

### Performance Optimizations
- Response caching
- Duplicate product removal
- Error handling and fallbacks

---

## 🏗 Architecture

```
Frontend (Next.js)
        │
        ▼
Backend API (Node.js + Express)
        │
        ▼
AI Router (Gemini)
        │
        ▼
Kapruka MCP Server
        │
        ▼
Kapruka Product Catalog
```

---

## 🛠 Tech Stack

### Frontend
- Next.js
- React
- TypeScript

### Backend
- Node.js
- Express.js

### AI
- Google Gemini API

### Integration
- Kapruka MCP Server

---

## 📂 Project Structure

```text
kapruka-ai-agent/
│
├── backend/
│   ├── clients/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── app/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone <repository-url>
cd kapruka-ai-agent
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file:

```env
PORT=5000
GEMINI_API_KEY=YOUR_API_KEY
MCP_SERVER_URL=YOUR_MCP_SERVER_URL
```

Start backend:

```bash
npm start
```

or

```bash
node server.js
```

Backend runs on:

```text
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend

npm install
```

Run development server:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```

---

## API Example

### Search Products

Request:

```json
{
  "message": "coconut"
}
```

Response:

```json
{
  "success": true,
  "data": {
    "type": "products",
    "products": [
      {
        "name": "King Coconut",
        "id": "FRUITS00183",
        "price": 310,
        "url": "https://www.kapruka.com/..."
      }
    ]
  }
}
```

---

## AI Workflow

1. User enters a natural language query.
2. Gemini classifies the request.
3. Backend routes the request.
4. Kapruka MCP tool is called.
5. Product results are returned.
6. Results are parsed and normalized.
7. Duplicate products are removed.
8. Product cards are rendered in the frontend.

---

## Future Improvements

- Product image integration
- Product recommendations
- User authentication
- Checkout workflow
- Order tracking
- Voice search
- AI shopping assistant memory
- Product comparison engine

---

## Challenge Submission

This project was developed as part of the Kapruka AI Agent Challenge.

### Key Objectives Achieved

✅ Natural language shopping experience

✅ AI-powered routing

✅ Kapruka MCP integration

✅ Product discovery

✅ Modern frontend interface

✅ Structured API responses

---

## Author

**Suneth Madhuwantha**

Full Stack Developer

Sri Lanka 🇱🇰
