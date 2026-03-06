<div align="center">

# 🍔 Foodon - Food Delivery Platform

### A Complete, Production-Ready Full-Stack MERN Food Delivery Platform with AI Features

[![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)](https://github.com)
[![Node.js](https://img.shields.io/badge/Node.js-v18+-brightgreen)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-v18+-blue)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)
[![Free Tier](https://img.shields.io/badge/All%20Services-100%25%20FREE-success)](https://github.com)

**Built entirely with FREE services and APIs - No paid subscriptions required!**

</div>


- ✅ ## 🚀 Features

### Core FeaturesUser Authentication (JWT-based with role-based access)
- ✅ Restaurant Management (Create, update, delete restaurants)
- ✅ Menu & Food Catalog (Browse, search, filter menu items)
- ✅ Shopping Cart System (Add, update, remove items)
- ✅ Order Management with Real-time Updates (Socket.IO)
- ✅ Reviews & Ratings System
- ✅ Admin Dashboard with Analytics
- ✅ Cash on Delivery (COD) Payment

### AI Features Implemented in This Project 🤖

#### 1. **Intelligent AI Chatbot** (`backend/services/aiService.js`)
- **Implementation**: Multi-layer AI system with fallback
- **Primary**: Groq API (Llama 3.1 8B Instant) - if `GROQ_API_KEY` is set
- **Fallback**: HuggingFace Inference API (DialoGPT-large) - if `HUGGINGFACE_API_KEY` is set
- **Smart Fallback**: Pattern-based responses - works without API keys
- **Features Implemented**:
  - Context-aware conversations (maintains last 5-6 messages)
  - Foodon platform knowledge base (15+ cuisines, payment methods, delivery info)
  - Real-time database search for menu items and restaurants
  - User context awareness (checks if user is logged in, has orders)
  - Natural language understanding for food delivery queries
  - Pattern matching for: order tracking, menu search, delivery time, payment questions

#### 2. **AI-Powered Recommendation System** (`backend/services/recommendationService.js`)
- **Algorithm**: Collaborative Filtering
- **Implementation Details**:
  - Analyzes user's past order history
  - Tracks ordered items to avoid duplicates
  - Finds popular items from other users
  - Filters by user's favorite cuisines (if set)
  - Considers item ratings and availability
  - Returns top N recommendations based on relevance score

#### 3. **AI Content Generation** (`backend/services/aiService.js`)
- **Models Used**: Groq Llama 3.1 or HuggingFace GPT-2
- **Implemented Features**:
  - Restaurant description generation (2-3 sentences)
  - Menu item description generation
  - Tagline generation (5-8 words)
- **API Endpoint**: `POST /api/ai/generate-content`

#### 4. **Intelligent Search** (`backend/services/aiService.js` - `chatWithContext` method)
- Database-powered search for menu items
- Restaurant search by name or cuisine
- Food keyword recognition (pizza, burger, biryani, etc.)
- Returns actual items with prices from database

### Real-Time Features
- 🔴 Live Order Status Updates (Socket.IO)
- 💬 Real-time order tracking

### UI/UX
- 🎨 Material-UI Components
- 🌓 Dark/Light Theme Toggle
- 📱 Fully Responsive Design
- 🗺️ Map Integration (Leaflet.js)

## 🛠️ Technology Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | v18+ | Runtime environment |
| Express.js | ^4.18.2 | Web framework |
| MongoDB Atlas | Free Tier | Database |
| Mongoose | ^8.0.3 | ODM for MongoDB |
| Socket.IO | ^4.5.4 | Real-time communication |
| JWT (jsonwebtoken) | ^9.0.2 | Authentication |
| bcryptjs | ^2.4.3 | Password hashing |
| Nodemailer | ^6.9.7 | Email service (Gmail SMTP) |
| Multer | ^1.4.5 | File upload handling |
| Cloudinary | ^1.41.0 | Image storage (optional) |
| express-validator | ^7.0.1 | Input validation |
| Axios | ^1.6.2 | HTTP client |
| dotenv | ^16.3.1 | Environment variables |
| CORS | ^2.8.5 | Cross-origin resource sharing |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React.js | v18+ | UI framework |
| Material-UI (MUI) | Latest | Component library |
| React Router | v6+ | Client-side routing |
| Socket.IO Client | ^4.5.4 | Real-time updates |
| Recharts | Latest | Data visualization |
| Leaflet.js | Latest | Interactive maps |
| Axios | Latest | API communication |

### AI Services Used
| Service | Model | Purpose | Free Tier |
|---------|-------|---------|-----------|
| Groq API | Llama 3.1 8B Instant | Chatbot & Content Generation | 30 req/min, 14,400/day |
| HuggingFace API | DialoGPT-large, GPT-2 | Chatbot & Content Generation | Unlimited (rate limited) |
| Intelligent Fallback | Pattern Matching | Chatbot (no API keys needed) | Unlimited |

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (Free) or local MongoDB
- Gmail account (for email service) - Optional
- Cloudinary account (Free) - Optional
- Groq API key (Free) - Optional for better AI
- HuggingFace API key (Free) - Optional

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d

# Optional - Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Optional - Email (Gmail SMTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password

# Optional - AI Services
GROQ_API_KEY=your_groq_api_key
HUGGINGFACE_API_KEY=your_huggingface_token

FRONTEND_URL=http://localhost:3000
```

4. Seed the database with sample data:
```bash
npm run seed
```
This creates:
- 3 users (admin, restaurant owner, regular user)
- 11 restaurants with full details
- 50+ menu items across all restaurants (prices in Indian Rupees)

5. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm start
```

## 🔧 Configuration

### MongoDB Atlas (Free Tier)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Add it to `MONGODB_URI` in backend `.env`
5. Whitelist IP: `0.0.0.0/0` (for development)

### Gmail SMTP (Optional)
1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password: Google Account → Security → 2-Step Verification → App passwords
3. Use your Gmail and App Password in `EMAIL_USER` and `EMAIL_PASS`

### Cloudinary (Optional)
1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Get your credentials from Dashboard
3. Add to `.env` file
4. If not configured, images will be stored locally in `uploads/` directory

### AI Services (Optional - Chatbot works without them)

#### Groq API (Recommended for best AI experience)
1. Sign up at [Groq Console](https://console.groq.com/) (free, no credit card)
2. Create an API key
3. Add to `GROQ_API_KEY` in `.env`
4. Provides fast responses (< 1 second) using Llama 3.1

#### HuggingFace API (Alternative)
1. Sign up at [HuggingFace](https://huggingface.co/)
2. Go to Settings → Access Tokens
3. Create a token
4. Add to `HUGGINGFACE_API_KEY` in `.env`

#### No API Keys (Intelligent Fallback)
- Chatbot works without any API keys
- Uses pattern matching and knowledge base
- Searches database for menu items
- Provides helpful responses for food delivery queries

## 📁 Project Structure

```
Foodon/
├── backend/
│   ├── config/
│   │   └── cloudinary.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Restaurant.js
│   │   ├── MenuItem.js
│   │   ├── Order.js
│   │   ├── Cart.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── restaurants.js
│   │   ├── menu.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   ├── reviews.js
│   │   ├── ai.js
│   │   ├── admin.js
│   │   └── users.js
│   ├── services/
│   │   ├── aiService.js          # AI Chatbot & Content Generation
│   │   └── recommendationService.js  # Recommendation Engine
│   ├── scripts/
│   │   └── seed.js               # Database seeding script
│   ├── utils/
│   │   ├── generateToken.js
│   │   ├── sendEmail.js
│   │   └── crypto.js
│   ├── server.js
│   ├── start.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PrivateRoute.js
│   │   │   └── Chatbot.js        # AI Chatbot UI
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── SocketContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Restaurants.js
│   │   │   ├── RestaurantDetail.js
│   │   │   ├── Menu.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── Orders.js
│   │   │   ├── OrderDetail.js
│   │   │   ├── Profile.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── AdminDashboard.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/forgotpassword` - Forgot password
- `PUT /api/auth/resetpassword/:token` - Reset password

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get restaurant details
- `POST /api/restaurants` - Create restaurant (Auth: Restaurant/Admin)
- `PUT /api/restaurants/:id` - Update restaurant (Auth: Restaurant/Admin)
- `DELETE /api/restaurants/:id` - Delete restaurant (Auth: Restaurant/Admin)

### Menu
- `GET /api/menu` - Get menu items (with filters)
- `GET /api/menu/:id` - Get menu item details
- `POST /api/menu` - Create menu item (Auth: Restaurant/Admin)
- `PUT /api/menu/:id` - Update menu item (Auth: Restaurant/Admin)
- `DELETE /api/menu/:id` - Delete menu item (Auth: Restaurant/Admin)

### Cart
- `GET /api/cart` - Get user's cart (Auth)
- `POST /api/cart` - Add item to cart (Auth)
- `PUT /api/cart/:itemId` - Update cart item quantity (Auth)
- `DELETE /api/cart/:itemId` - Remove item from cart (Auth)
- `DELETE /api/cart` - Clear cart (Auth)

### Orders
- `GET /api/orders` - Get user's orders (Auth)
- `GET /api/orders/:id` - Get order details (Auth)
- `POST /api/orders` - Create order (Auth)
- `PUT /api/orders/:id/status` - Update order status (Auth: Restaurant/Admin)

### AI Features
- `POST /api/ai/chat` - AI Chatbot (Public, but uses user context if logged in)
- `GET /api/ai/recommendations` - Get personalized recommendations (Auth)
- `GET /api/ai/recommendations/popular` - Get popular items (Public)
- `GET /api/ai/recommendations/similar/:itemId` - Get similar items (Public)
- `POST /api/ai/generate-content` - Generate AI content (Auth: Restaurant/Admin)

### Reviews
- `GET /api/reviews/:restaurantId` - Get restaurant reviews
- `POST /api/reviews` - Create review (Auth)
- `PUT /api/reviews/:id` - Update review (Auth)
- `DELETE /api/reviews/:id` - Delete review (Auth)

### Admin
- `GET /api/admin/stats` - Get dashboard stats (Admin)
- `GET /api/admin/users` - Get all users (Admin)
- `PUT /api/admin/users/:id` - Update user (Admin)
- `DELETE /api/admin/users/:id` - Delete user (Admin)

## 🔐 User Roles

- **User**: Browse restaurants, add to cart, place orders, write reviews
- **Restaurant**: Manage own restaurant and menu items
- **Admin**: Full access to all features, manage users, restaurants, orders

## 🤖 AI Implementation Details

### Chatbot Architecture (Implemented in `backend/services/aiService.js`)

The chatbot uses a 4-layer fallback system:

1. **Database Search Layer**: Searches menu items and restaurants from MongoDB
2. **Groq API Layer**: Uses Llama 3.1 8B Instant (if `GROQ_API_KEY` is set)
3. **HuggingFace API Layer**: Uses DialoGPT-large (if `HUGGINGFACE_API_KEY` is set)
4. **Intelligent Fallback Layer**: Pattern matching with Foodon knowledge base

**Knowledge Base** (defined in `getKnowledgeBase()` method):
- Platform name: "Foodon - Food Delivery Platform"
- 15+ cuisine types
- Payment method: Cash on Delivery
- Delivery time ranges
- Platform features

**Context Awareness**:
- Maintains conversation history (last 5-6 messages)
- Checks user login status
- Checks user's order history
- Adapts responses based on user state

### Recommendation Engine (Implemented in `backend/services/recommendationService.js`)

**Algorithm Flow**:
1. Get user's past orders
2. Extract ordered items (to exclude from recommendations)
3. Find popular items from other users' orders
4. Filter by user's favorite cuisines (if available)
5. Consider item ratings and availability
6. Calculate relevance score
7. Return top N recommendations

**Methods Implemented**:
- `getRecommendations(userId, limit)` - Personalized recommendations
- `getPopularItems(limit)` - Most ordered items
- `getSimilarItems(itemId, limit)` - Items in same category/restaurant

### Content Generation (Implemented in `backend/services/aiService.js`)

**Methods**:
- `generateRestaurantDescription(name, cuisine)` - Generates restaurant descriptions
- `generateMenuItemDescription(name, category)` - Generates menu item descriptions
- `generateTagline(restaurantName)` - Generates marketing taglines

**Models Used**:
- Groq Llama 3.1 (if API key available)
- HuggingFace GPT-2 (fallback)
- Default templates (if no API keys)

## 🚀 Deployment

### Frontend (Vercel/Netlify)

#### Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Set build command: `cd frontend && npm install && npm run build`
4. Set output directory: `frontend/build`
5. Add environment variables:
   - `REACT_APP_API_URL`: Your backend URL
   - `REACT_APP_SOCKET_URL`: Your backend URL

#### Netlify
1. Push code to GitHub
2. Import project in Netlify
3. Set build command: `cd frontend && npm install && npm run build`
4. Set publish directory: `frontend/build`
5. Add environment variables (same as Vercel)

### Backend (Render Free Tier)

1. Push code to GitHub
2. Create new Web Service in Render
3. Connect your repository
4. Set build command: `cd backend && npm install`
5. Set start command: `cd backend && npm start`
6. Add environment variables from `.env`
7. Render will provide a URL

### Database
- MongoDB Atlas Free Tier is cloud-hosted
- No additional deployment needed

## 📝 Notes

- ✅ All services used are **100% FREE**
- ✅ No paid APIs or services required
- ✅ Payment is handled via Cash on Delivery (COD)
- ✅ AI chatbot works without API keys (intelligent fallback)
- ✅ Images can be stored locally if Cloudinary is not configured
- ✅ All prices are in Indian Rupees (₹)
- ✅ Database seeding creates 11 restaurants and 50+ menu items

## 🆘 Support

### Common Issues

**Chatbot not responding?**
- Check if backend is running
- Verify API keys in `.env` (optional - fallback works without them)
- Check backend terminal for errors

**Database connection failed?**
- Verify MongoDB Atlas connection string
- Check network access in Atlas dashboard
- Ensure IP is whitelisted

**Images not uploading?**
- Check Cloudinary credentials (optional)
- Local storage will be used if Cloudinary not configured
- Ensure `uploads/` directory exists

### Documentation
- 📖 [QUICK_START.md](QUICK_START.md) - Quick setup guide
- 📖 [backend/QUICK_FIX.md](backend/QUICK_FIX.md) - Troubleshooting
- 📖 [backend/AI_SETUP.md](backend/AI_SETUP.md) - AI configuration details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

---

<div align="center">

**Built with ❤️ using only FREE services**

⭐ Star this repo if you find it helpful!

</div>
