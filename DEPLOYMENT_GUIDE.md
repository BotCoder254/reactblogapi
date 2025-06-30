# Deployment Guide: Blog API to Render

This guide will walk you through deploying your Blog API to Render and preparing it for use with a React application.

## 🚀 Pre-Deployment Checklist

Before deploying, ensure you have:

- [x] MongoDB Atlas account (for cloud database)
- [x] Render account (free tier available)
- [x] Git repository (GitHub/GitLab) with your code
- [x] Environment variables configured

## 📋 Step 1: Set Up MongoDB Atlas

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://cloud.mongodb.com/)
   - Sign up for a free account
   - Create a new cluster (free tier M0)

2. **Configure Database Access**
   - Go to Database Access in Atlas dashboard
   - Add a new database user
   - Choose password authentication
   - Save username and password for later

3. **Configure Network Access**
   - Go to Network Access
   - Add IP Address: `0.0.0.0/0` (allow access from anywhere)
   - Or add specific Render IP ranges for better security

4. **Get Connection String**
   - Go to Clusters → Connect → Connect your application
   - Choose Node.js driver
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Example: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/blogs_api`

## 🚀 Step 2: Prepare Your Code for Deployment

1. **Update Environment Variables**
   
   Update your `.env` file template:
   ```env
   # Server Configuration
   PORT=10000
   NODE_ENV=production
   
   # Database Configuration (MongoDB Atlas)
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/blogs_api
   
   # JWT Configuration (Use a strong secret in production)
   JWT_SECRET=your_super_secure_jwt_secret_key_with_at_least_32_characters
   JWT_EXPIRES_IN=7d
   
   # CORS Configuration (Add your React app URLs)
   CORS_ORIGINS=https://your-react-app.vercel.app,https://your-react-app.netlify.app
   ```

2. **Create Production-Ready Scripts**
   
   Your `package.json` should have:
   ```json
   {
     "scripts": {
       "start": "node app.js",
       "dev": "nodemon app.js",
       "test": "echo \"Error: no test specified\" && exit 1"
     },
     "engines": {
       "node": ">=14.0.0",
       "npm": ">=6.0.0"
     }
   }
   ```

3. **Update CORS Configuration**
   
   Update `app.js` CORS settings:
   ```javascript
   app.use(cors({
     origin: process.env.NODE_ENV === 'production' 
       ? process.env.CORS_ORIGINS?.split(',') || []
       : ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:5173'],
     credentials: true,
     methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
     allowedHeaders: ['Content-Type', 'Authorization']
   }));
   ```

## 🔧 Step 3: Deploy to Render

### Method 1: Using Render Dashboard (Recommended)

1. **Connect Repository**
   - Log in to [Render](https://render.com/)
   - Click "New +" → "Web Service"
   - Connect your GitHub/GitLab repository
   - Select your blog API repository

2. **Configure Service**
   - **Name**: `blog-api` (or your preferred name)
   - **Environment**: `Node`
   - **Region**: Choose closest to your users
   - **Branch**: `main` or `master`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

3. **Set Environment Variables**
   Click "Advanced" and add these environment variables:
   ```
   NODE_ENV=production
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_super_secure_jwt_secret_key
   JWT_EXPIRES_IN=7d
   PORT=10000
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete (5-10 minutes)
   - Your API will be available at: `https://your-service-name.onrender.com`

### Method 2: Using render.yaml (Alternative)

If you prefer Infrastructure as Code, use the `render.yaml` file:

```yaml
services:
  - type: web
    name: blog-api
    env: node
    plan: free
    buildCommand: npm install
    startCommand: npm start
    healthCheckPath: /api/health
    envVars:
      - key: NODE_ENV
        value: production
      - key: PORT
        value: 10000
      - key: MONGODB_URI
        sync: false # Set in dashboard
      - key: JWT_SECRET
        sync: false # Set in dashboard
      - key: JWT_EXPIRES_IN
        value: 7d
```

## ✅ Step 4: Verify Deployment

1. **Check Health Endpoint**
   - Visit: `https://your-api-url.onrender.com/api/health`
   - Should return successful response

2. **Check API Documentation**
   - Visit: `https://your-api-url.onrender.com/api/docs`
   - Should show complete API documentation

3. **Test API Endpoints**
   ```bash
   # Test user registration
   curl -X POST https://your-api-url.onrender.com/api/register \
     -H "Content-Type: application/json" \
     -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
   
   # Test blog retrieval
   curl https://your-api-url.onrender.com/api/blogs
   ```

## 🔧 Step 5: Configure for React App

1. **Update React Environment Variables**
   
   In your React app's `.env` file:
   ```env
   REACT_APP_API_URL=https://your-api-url.onrender.com/api
   ```

2. **Update CORS Settings**
   
   After deploying your React app, update the API's CORS configuration:
   - Go to Render dashboard → Your service → Environment
   - Update `CORS_ORIGINS` to include your React app URLs:
     ```
     CORS_ORIGINS=https://your-react-app.vercel.app,https://your-react-app.netlify.app
     ```

## 🛡️ Security Considerations

1. **JWT Secret**
   - Use a strong, random JWT secret (minimum 32 characters)
   - Generate using: `openssl rand -base64 32`

2. **Database Security**
   - Use MongoDB Atlas with IP whitelisting
   - Create dedicated database user with minimal permissions
   - Use strong passwords

3. **CORS Configuration**
   - Only allow specific domains in production
   - Avoid using `*` for origins in production

4. **Environment Variables**
   - Never commit sensitive data to Git
   - Use Render's environment variable encryption

## 📊 Monitoring and Maintenance

1. **Health Checks**
   - Render automatically monitors your `/api/health` endpoint
   - Set up alerts for downtime

2. **Logs**
   - Access logs via Render dashboard
   - Monitor for errors and performance issues

3. **Database Monitoring**
   - Use MongoDB Atlas monitoring tools
   - Set up alerts for high usage

## 🚀 Performance Optimization

1. **Database Optimization**
   - Create indexes for frequently queried fields
   - Use pagination for large datasets (already implemented)

2. **Caching**
   - Consider adding Redis for session storage
   - Implement response caching for static data

3. **Rate Limiting**
   - Add rate limiting middleware for production use
   - Protect against abuse and DoS attacks

## 🔄 CI/CD Pipeline (Optional)

Set up automatic deployments:

1. **GitHub Actions**
   ```yaml
   name: Deploy to Render
   on:
     push:
       branches: [main]
   
   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v2
         - name: Deploy to Render
           uses: JorgeLNJunior/render-deploy@v1.4.4
           with:
             service_id: ${{ secrets.RENDER_SERVICE_ID }}
             api_key: ${{ secrets.RENDER_API_KEY }}
   ```

## 🆘 Troubleshooting

### Common Issues:

1. **Build Failures**
   - Check Node.js version compatibility
   - Ensure all dependencies are in `package.json`
   - Review build logs in Render dashboard

2. **Database Connection Issues**
   - Verify MongoDB Atlas connection string
   - Check network access settings
   - Ensure database user has proper permissions

3. **CORS Errors**
   - Update CORS origins with your React app URLs
   - Check for typos in URLs
   - Ensure protocol (https/http) matches

4. **Environment Variable Issues**
   - Verify all required variables are set
   - Check for typos in variable names
   - Restart service after updating variables

### Getting Help:

- **Render Documentation**: [https://render.com/docs](https://render.com/docs)
- **MongoDB Atlas Support**: [https://docs.atlas.mongodb.com/](https://docs.atlas.mongodb.com/)
- **API Documentation**: `YOUR_API_URL/api/docs`

## 📝 Quick Reference

**Your Deployed API URLs:**
- Health Check: `https://your-api-url.onrender.com/api/health`
- Documentation: `https://your-api-url.onrender.com/api/docs`
- Base URL for React: `https://your-api-url.onrender.com/api`

**Important Commands:**
```bash
# Test API health
curl https://your-api-url.onrender.com/api/health

# View API documentation
curl https://your-api-url.onrender.com/api/docs

# Test user registration
curl -X POST https://your-api-url.onrender.com/api/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"password123"}'
```

🎉 **Congratulations!** Your Blog API is now deployed and ready to use with your React application!

---

## Next Steps

1. Deploy your React application to Vercel/Netlify
2. Update CORS settings with your React app URL
3. Test the complete integration
4. Set up monitoring and alerts
5. Consider adding additional features like file uploads, comments, etc.

Happy coding! 🚀
