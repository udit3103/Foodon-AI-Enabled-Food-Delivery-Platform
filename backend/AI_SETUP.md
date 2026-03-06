# 🤖 AI Chatbot Setup Guide

## Enhanced Intelligent Chatbot

The chatbot has been upgraded with:
- ✅ Free LLM integration (Groq or HuggingFace)
- ✅ Food delivery knowledge base
- ✅ Context-aware responses
- ✅ Database integration for real-time information
- ✅ Intelligent fallback system

## 🚀 Free AI Options

### Option 1: Groq API (Recommended - Fast & Free)

**Why Groq?**
- ⚡ Very fast responses (under 1 second)
- 🆓 Free tier with generous limits
- 🧠 Uses Llama 3.1 (8B) - high quality responses
- ✅ No credit card required

**Setup:**
1. Go to: https://console.groq.com/
2. Sign up (free)
3. Create an API key
4. Add to `backend/.env`:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```

**Free Tier Limits:**
- 30 requests per minute
- 14,400 requests per day
- More than enough for development and small production use

### Option 2: HuggingFace API (Free Alternative)

**Setup:**
1. Go to: https://huggingface.co/
2. Sign up (free)
3. Go to Settings → Access Tokens
4. Create a token
5. Add to `backend/.env`:
   ```env
   HUGGINGFACE_API_KEY=your_huggingface_token_here
   ```

**Free Tier:**
- Unlimited requests (with rate limits)
- Various free models available

### Option 3: No API Key (Intelligent Fallback)

If no API keys are set, the chatbot uses an intelligent fallback system that:
- Understands common food delivery questions
- Provides helpful, context-aware responses
- Works without any external API

## 🧠 What the Chatbot Can Do

### Intelligent Features:
1. **Context Awareness**
   - Knows if user is logged in
   - Remembers conversation history
   - Understands user's order history

2. **Food Delivery Knowledge**
   - Restaurant information
   - Menu items and prices
   - Delivery times and fees
   - Payment options
   - Order tracking

3. **Smart Responses**
   - Answers questions about orders
   - Helps find restaurants and dishes
   - Provides recommendations
   - Explains platform features
   - Handles greetings and thank yous

4. **Database Integration**
   - Can search for menu items
   - Shows real restaurant data
   - Provides actual prices and availability

## 📝 Example Conversations

**User:** "What restaurants do you have?"
**Bot:** "We partner with 11+ restaurants offering various cuisines including Italian, Indian, Chinese, Mexican, Japanese, and more! Use the search and filter options to find restaurants by cuisine, location, or rating. What type of food are you looking for?"

**User:** "How long does delivery take?"
**Bot:** "Delivery times typically range from 20-60 minutes depending on your location and the restaurant. Street food and fast food items usually arrive faster (20-35 min), while full meals from restaurants may take 30-60 minutes. The estimated time is shown for each restaurant."

**User:** "Find biryani"
**Bot:** "I found these items matching 'biryani':
• Hyderabadi Chicken Biryani from Biryani Express - ₹329
• Mutton Biryani from Biryani Express - ₹399
• Veg Biryani from Biryani Express - ₹249
You can click on any restaurant to view the full menu and add items to your cart!"

## 🔧 Configuration

### Minimal Setup (Works Out of the Box)
- No API keys needed
- Intelligent fallback system active
- Provides helpful responses

### Enhanced Setup (Recommended)
1. Get Groq API key (free)
2. Add to `.env`: `GROQ_API_KEY=your_key`
3. Restart backend
4. Enjoy faster, more intelligent responses!

## 💡 Tips

1. **For Best Results:** Use Groq API (fastest, best quality)
2. **For Development:** Fallback system works great
3. **For Production:** Set up Groq API key for better UX

## 🎯 The Chatbot Understands:

- Order tracking questions
- Menu and food item queries
- Restaurant recommendations
- Delivery time questions
- Payment inquiries
- Cart and checkout help
- General platform questions
- Greetings and polite conversation

## ✅ Ready to Use!

The chatbot is ready to use right now - no setup required! It will automatically:
- Use Groq if API key is set
- Fall back to HuggingFace if available
- Use intelligent fallback if no APIs configured

**Just start chatting!** 🚀


