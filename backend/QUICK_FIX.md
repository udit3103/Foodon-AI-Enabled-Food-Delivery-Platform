# Quick Fix Guide - Server Error on Login/Register

## ✅ Automatic Fix Applied!

I've set up everything to work automatically. Here's what was done:

### 1. Created `.env` file with defaults
- JWT_SECRET is set (works for development)
- MongoDB URI has a default (local MongoDB)
- All optional services are configured

### 2. Enhanced Error Handling
- Better error messages
- Server won't crash on missing configs
- Detailed logging for debugging

### 3. Improved Startup
- Checks MongoDB connection before starting
- Shows helpful error messages
- Provides solutions automatically

## 🚀 How to Run

### Option 1: With Local MongoDB
```bash
cd backend
npm install
npm run dev
```

### Option 2: With MongoDB Atlas (Recommended - Free)

1. **Get Free MongoDB Atlas Account:**
   - Go to: https://www.mongodb.com/cloud/atlas
   - Sign up (free forever)
   - Create a free cluster

2. **Get Connection String:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password

3. **Update .env file:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/foodon?retryWrites=true&w=majority
   ```

4. **Whitelist IP:**
   - In Atlas, go to Network Access
   - Add IP: `0.0.0.0/0` (allows all IPs for development)

5. **Start Server:**
   ```bash
   cd backend
   npm run dev
   ```

## 🔍 Check if it's Working

1. **Backend should show:**
   ```
   ✅ MongoDB Connected
   Server running on port 5000
   ```

2. **Test in browser:**
   ```
   http://localhost:5000/api/health
   ```
   Should return: `{"status":"OK","message":"Foodon API is running"}`

3. **Try Register/Login:**
   - Should work now!
   - Check backend terminal for any errors

## ❌ Still Getting Errors?

### Check Backend Terminal
The terminal will show exactly what's wrong:
- MongoDB connection errors
- Missing dependencies
- Port conflicts

### Common Issues:

**"Port 5000 already in use"**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in .env
PORT=5001
```

**"Cannot find module"**
```bash
cd backend
npm install
```

**"MongoDB connection failed"**
- Make sure MongoDB is running (if local)
- Or use MongoDB Atlas (free, cloud-based)

## 📝 Test Credentials (After Seeding)

After running `npm run seed`:
- Admin: `admin@foodon.com` / `admin123`
- User: `user@foodon.com` / `user123`

## ✅ Everything Should Work Now!

The server is configured to work with minimal setup. Just make sure:
1. MongoDB is accessible (local or Atlas)
2. Dependencies are installed (`npm install`)
3. Backend is running (`npm run dev`)

If you still see errors, check the backend terminal - it will tell you exactly what's wrong!


