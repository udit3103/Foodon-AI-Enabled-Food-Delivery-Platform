# 🚀 Quick Start Guide

## Prerequisites Checklist

- [ ] Node.js installed (v14+)
- [ ] MongoDB Atlas account (free)
- [ ] Gmail account (for email)
- [ ] (Optional) Cloudinary account (free)
- [ ] (Optional) HuggingFace account (free)

## Step-by-Step Setup

### 1. Clone/Download the Project

```bash
cd Foodon
```

### 2. Backend Setup (5 minutes)

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` file with your credentials:
- MongoDB Atlas connection string
- JWT secret (any random string)
- Gmail credentials (for password reset)
- (Optional) Cloudinary credentials
- (Optional) HuggingFace API key

```bash
npm run dev
```

Backend should be running on `http://localhost:5000`

**Important:** Seed the database with sample data:
```bash
npm run seed
```

This creates:
- Admin user: `admin@foodon.com` / `admin123`
- Restaurant owner: `owner@foodon.com` / `owner123`
- Regular user: `user@foodon.com` / `user123`
- 6 restaurants with menus

### 3. Frontend Setup (3 minutes)

Open a new terminal:

```bash
cd frontend
npm install
```

Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

```bash
npm start
```

Frontend should open at `http://localhost:3000`

### 4. Create Your First Admin User

1. Register a new user at `http://localhost:3000/register`
2. In MongoDB Atlas, find your user document
3. Change `role` from `"user"` to `"admin"`
4. Now you can access `/admin` dashboard

## 🎯 Quick Test

1. **Register** → Create account
2. **Browse Restaurants** → View available restaurants
3. **Add to Cart** → Add items to cart
4. **Checkout** → Place order (COD)
5. **Track Order** → View real-time order status
6. **Chatbot** → Click chat icon, ask questions

## 🔧 Common Issues

### MongoDB Connection Error
- Check your MongoDB Atlas connection string
- Ensure IP whitelist includes `0.0.0.0/0` (for development)

### Email Not Sending
- Enable 2FA on Gmail
- Generate App Password (not regular password)
- Use App Password in `EMAIL_PASS`

### Images Not Uploading
- If Cloudinary not configured, images save locally in `backend/uploads/`
- Make sure `uploads/` folder exists

### AI Chatbot Not Working
- If HuggingFace not configured, chatbot uses fallback responses
- Still functional, just not AI-powered

## 📱 Testing on Mobile

1. Find your computer's local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Update frontend `.env`: `REACT_APP_API_URL=http://YOUR_IP:5000/api`
3. Update backend `.env`: `FRONTEND_URL=http://YOUR_IP:3000`
4. Restart both servers
5. Access from mobile: `http://YOUR_IP:3000`

## ✅ You're Ready!

The platform is now running locally. All features work without any paid services!

---

**Need Help?** Check the main README.md for detailed documentation.

