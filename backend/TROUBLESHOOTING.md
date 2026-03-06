# Troubleshooting Guide

## Server Error on Login/Register

### Common Issues and Solutions:

### 1. **Missing Environment Variables**

Make sure you have a `.env` file in the `backend` directory with at least:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=any_random_string_here
PORT=5000
```

**Quick Fix:**
- Copy `.env.example` to `.env`
- Set `JWT_SECRET` to any random string (e.g., `my_secret_key_12345`)
- Set `MONGODB_URI` to your MongoDB connection string

### 2. **MongoDB Not Connected**

**Symptoms:**
- Server starts but login/register fails
- Console shows MongoDB connection error

**Solutions:**
- If using MongoDB Atlas: Check your connection string
- If using local MongoDB: Make sure MongoDB is running
- Check if IP is whitelisted (for Atlas)
- Verify username/password in connection string

**Test Connection:**
```bash
# Check if MongoDB is accessible
mongosh "your_connection_string"
```

### 3. **Backend Server Not Running**

**Check:**
```bash
cd backend
npm install  # Make sure dependencies are installed
npm run dev  # Start the server
```

**Should see:**
```
✅ MongoDB Connected
Server running on port 5000
```

### 4. **CORS Issues**

**Symptoms:**
- Frontend can't connect to backend
- Network errors in browser console

**Solution:**
- Make sure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Default: `http://localhost:3000`

### 5. **Port Already in Use**

**Error:** `EADDRINUSE: address already in use`

**Solution:**
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in .env
PORT=5001
```

### 6. **Missing Dependencies**

**Solution:**
```bash
cd backend
rm -rf node_modules
npm install
```

### 7. **Check Backend Logs**

When you try to login/register, check the backend terminal for error messages. They will show exactly what's wrong.

**Common Error Messages:**
- `JWT_SECRET is not defined` → Set JWT_SECRET in .env
- `MongoDB connection error` → Check MongoDB connection
- `User already exists` → Email is already registered
- `Invalid credentials` → Wrong email/password

### 8. **Test Backend Directly**

Test if backend is working:
```bash
# In browser or Postman
GET http://localhost:5000/api/health

# Should return:
{ "status": "OK", "message": "Foodon API is running" }
```

### 9. **Frontend API URL**

Make sure frontend `.env` has:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 10. **Database Issues**

If you get "User already exists" for new emails:
- Check MongoDB directly
- Clear users collection if needed:
```javascript
// In MongoDB shell or Compass
db.users.deleteMany({})
```

## Still Having Issues?

1. **Check Browser Console** (F12) for frontend errors
2. **Check Backend Terminal** for server errors
3. **Check Network Tab** in browser to see API response
4. **Verify .env files** exist and have correct values

## Quick Test

1. Start backend: `cd backend && npm run dev`
2. Test health: `curl http://localhost:5000/api/health`
3. Try registering with a new email
4. Check backend terminal for errors


