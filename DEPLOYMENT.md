# ExercAIze - Deployment Guide

## ✅ Project Status: Ready for Deployment!

### Local Testing
✅ Dependencies updated and fixed  
✅ Environment variables configured  
✅ Database connection working  
✅ Server starts successfully on http://localhost:3000

---

## 🚀 Deploy to Heroku

### Prerequisites
```bash
# Install Heroku CLI if you haven't already
# Visit: https://devcenter.heroku.com/articles/heroku-cli
```

### Step 1: Initialize Git (if not already done)
```bash
cd "/Users/thisisjacopo/Desktop/Old Projects/ExersAIze"
git init
git add .
git commit -m "Initial commit - ExercAIze app ready for deployment"
```

### Step 2: Create Heroku App
```bash
heroku login
heroku create your-excersaize-app
```

### Step 3: Set Environment Variables on Heroku
```bash
heroku config:set MONGODB_URI="mongodb+srv://jacopodevs_db_user:Uyoh7sQymkDpbYOz@exercise.y0welt8.mongodb.net/?retryWrites=true&w=majority&appName=exercise"

heroku config:set SESSION_SECRET="som3thingr4Nd0M"

heroku config:set CLOUDINARY_NAME="dwm7kwpm5"
heroku config:set CLOUDINARY_KEY="944632634798561"  
heroku config:set CLOUDINARY_SECRET="kTiNmOlNC4ODzyEPpZiePYIePhw"
```

### Step 4: Deploy
```bash
git push heroku main
heroku open
```

---

## 🌐 Alternative: Deploy to Railway (Free Alternative)

### Step 1: Create account at railway.app
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login
```

### Step 2: Deploy
```bash
railway new
# Select "Deploy from GitHub repo" or "Empty project"
railway add --database mongodb
railway deploy
```

---

## 🔧 Environment Variables Needed:
- `MONGODB_URI`: Your MongoDB Atlas connection string
- `SESSION_SECRET`: Random secret for sessions  
- `CLOUDINARY_NAME`: Your Cloudinary cloud name
- `CLOUDINARY_KEY`: Your Cloudinary API key
- `CLOUDINARY_SECRET`: Your Cloudinary API secret

---

## 🎯 Features Working:
- User authentication (signup/login)
- Image uploads via Cloudinary
- Exercise routine management
- MongoDB database integration
- Session management