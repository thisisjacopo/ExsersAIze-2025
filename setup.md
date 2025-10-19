# ExercAIze Setup Instructions

## 1. Create your .env file
```bash
cp .env.example .env
```

## 2. Get your API keys:

### MongoDB Atlas (Free Tier)
1. Go to https://www.mongodb.com/atlas
2. Create account & new cluster
3. Get connection string: `mongodb+srv://username:password@cluster0.mongodb.net/exersaize`

### Cloudinary (Free Tier)
1. Go to https://cloudinary.com/
2. Create account
3. Get: Cloud Name, API Key, API Secret from Dashboard

## 3. Update .env file with your keys

## 4. Test locally
```bash
npm run dev
```

## 5. Deploy to Heroku
```bash
heroku create your-app-name
heroku config:set MONGODB_URI=your-mongo-uri
heroku config:set SESSION_SECRET=your-secret
heroku config:set CLOUDINARY_NAME=your-cloudinary-name
heroku config:set CLOUDINARY_KEY=your-key
heroku config:set CLOUDINARY_SECRET=your-secret
git add .
git commit -m "Updated for production"
git push heroku main
```