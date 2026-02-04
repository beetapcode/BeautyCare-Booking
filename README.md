# 📱 Beauty Care Booking System

Ứng dụng đặt lịch chăm sóc sắc đẹp trực tuyến với React và Node.js

## 📋 Cấu trúc Project

```
BeautyCare_Booking/
├── frontend/           # React App (Port 3000)
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── .gitignore
├── backend/            # Express API (Port 5000)
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── index.js
│   ├── package.json
│   ├── .env
│   └── .gitignore
└── README.md
```

## 🚀 Hướng dẫn cài đặt

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Truy cập: http://localhost:3000

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

API chạy trên: http://localhost:5000

## 🛠️ Công nghệ sử dụng

### Frontend
- **React 18** - UI Library
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP Client
- **CSS3** - Styling

### Backend
- **Express.js** - Web Framework
- **Cors** - Cross-origin requests
- **Mongoose** - MongoDB ODM
- **Dotenv** - Environment variables
- **Nodemon** - Development server

## 📝 Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend
- `npm run dev` - Start with nodemon
- `npm start` - Start production server

## 🔗 API Endpoints

- `GET /api` - API info
- `GET /api/health` - Health check

## 📦 Environment Variables

Backend `.env`:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/beauty-care
```

## 🤝 Development Workflow

1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Frontend proxy requests to `/api` → backend

## 📄 License

MIT
