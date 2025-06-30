# 🚀 Quick Deployment Checklist

## ✅ Pre-Deployment Setup

1. **MongoDB Atlas** (Free Tier)
   - [ ] Create account at [MongoDB Atlas](https://cloud.mongodb.com/)
   - [ ] Create new cluster (M0 Free)
   - [ ] Create database user with password
   - [ ] Set network access to `0.0.0.0/0`
   - [ ] Get connection string

2. **GitHub Repository**
   - [ ] Create new repository on GitHub
   - [ ] Push your code:
     ```bash
     git remote add origin https://github.com/yourusername/blog-api.git
     git branch -M main
     git push -u origin main
     ```

## 🔧 Render Deployment

1. **Create Render Account**
   - [ ] Sign up at [Render.com](https://render.com/)
   - [ ] Connect your GitHub account

2. **Deploy Web Service**
   - [ ] Click "New +" → "Web Service"
   - [ ] Connect your blog-api repository
   - [ ] Configure:
     - **Name**: `blog-api`
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`

3. **Environment Variables**
   Add these in Render dashboard:
   ```
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/blogs_api
   JWT_SECRET=your_super_secure_jwt_secret_32_chars_minimum
   JWT_EXPIRES_IN=7d
   PORT=10000
   ```

4. **Deploy & Test**
   - [ ] Click "Create Web Service"
   - [ ] Wait for deployment (5-10 minutes)
   - [ ] Test health endpoint: `https://your-api.onrender.com/api/health`
   - [ ] Check docs: `https://your-api.onrender.com/api/docs`

## 📱 React Integration

1. **Install Dependencies**
   ```bash
   npm install axios
   ```

2. **Environment Variables**
   ```env
   REACT_APP_API_URL=https://your-api.onrender.com/api
   ```

3. **Copy Integration Files**
   From `REACT_INTEGRATION.md`:
   - [ ] `src/services/api.js`
   - [ ] `src/services/authService.js`
   - [ ] `src/services/blogService.js`
   - [ ] `src/hooks/useAuth.js`
   - [ ] `src/hooks/useBlog.js`

## 🔗 Important URLs

After deployment, save these URLs:

- **API Base**: `https://your-api.onrender.com/api`
- **Health Check**: `https://your-api.onrender.com/api/health`
- **Documentation**: `https://your-api.onrender.com/api/docs`

## 🛡️ Security Checklist

- [ ] Strong JWT secret (32+ characters)
- [ ] MongoDB Atlas with restricted access
- [ ] CORS configured for your React app domains
- [ ] Environment variables secured in Render

## ✅ Testing Checklist

Test these endpoints after deployment:

```bash
# Health check
curl https://your-api.onrender.com/api/health

# Register user
curl -X POST https://your-api.onrender.com/api/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"password123"}'

# Get blogs
curl https://your-api.onrender.com/api/blogs
```

## 🚀 React App Deployment

Deploy your React app to:
- **Vercel**: [vercel.com](https://vercel.com/)
- **Netlify**: [netlify.com](https://netlify.com/)

Then update your API's CORS settings with the React app URLs.

## 📞 Need Help?

- **Render Issues**: Check [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
- **React Integration**: Check [REACT_INTEGRATION.md](./REACT_INTEGRATION.md)
- **API Documentation**: Visit your deployed API's `/api/docs`

🎉 **You're all set!** Your Blog API is ready for production use!
