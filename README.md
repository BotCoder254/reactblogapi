# Blog API

A Node.js REST API for a blog platform with user authentication and blog management functionality.

## Features

- **User Management**
  - User registration with username, email, and password
  - User login with JWT authentication
  - Password hashing with bcrypt
  - Protected routes with JWT middleware

- **Blog Management**
  - Create, read, update, and delete blog posts
  - View all blogs with pagination
  - View specific user's blogs
  - User can only modify their own blogs

- **Security**
  - JWT token authentication
  - Password hashing with bcrypt
  - Input validation with Joi
  - CORS enabled

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi
- **Security**: bcryptjs for password hashing

## Installation

1. Clone or download the project
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/blogs_api
   JWT_SECRET=your_jwt_secret_key_here_change_this_in_production
   JWT_EXPIRES_IN=7d
   ```

5. Make sure MongoDB is running on your system

6. Start the server:
   ```bash
   # Development mode with nodemon
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### User Endpoints

#### Register User
- **POST** `/api/register`
- **Body**:
  ```json
  {
    "username": "johndoe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

#### Login User
- **POST** `/api/login`
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

#### Get User Profile
- **GET** `/api/profile`
- **Headers**: `Authorization: Bearer <jwt_token>`

### Blog Endpoints

#### Create Blog Post
- **POST** `/api/blogs`
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Body**:
  ```json
  {
    "title": "My First Blog Post",
    "content": "This is the content of my blog post..."
  }
  ```

#### Get All Blog Posts
- **GET** `/api/blogs?page=1&limit=10`
- **Query Parameters**:
  - `page` (optional): Page number for pagination (default: 1)
  - `limit` (optional): Number of posts per page (default: 10)

#### Get Blog Post by ID
- **GET** `/api/blogs/:id`

#### Update Blog Post
- **PUT** `/api/blogs/:id`
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Body**:
  ```json
  {
    "title": "Updated Blog Title",
    "content": "Updated blog content..."
  }
  ```

#### Delete Blog Post
- **DELETE** `/api/blogs/:id`
- **Headers**: `Authorization: Bearer <jwt_token>`

#### Get Current User's Blogs
- **GET** `/api/blogs/user/my-blogs?page=1&limit=10`
- **Headers**: `Authorization: Bearer <jwt_token>`

#### Get Blogs by Specific User
- **GET** `/api/blogs/user/:userId?page=1&limit=10`

### Health Check
- **GET** `/api/health`

## Response Format

All API responses follow this format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data here
  }
}
```

For errors:
```json
{
  "success": false,
  "message": "Error message here"
}
```

## Database Schema

### User Model
```javascript
{
  username: String (required, unique, 3-30 chars),
  email: String (required, unique, valid email),
  password: String (required, min 6 chars, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Blog Model
```javascript
{
  title: String (required, 3-200 chars),
  content: String (required, min 10 chars),
  author: ObjectId (ref: User),
  slug: String (unique, auto-generated),
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Authentication errors
- Database errors
- Route not found errors
- Internal server errors

## Security Features

- Password hashing with bcrypt (salt rounds: 12)
- JWT token authentication
- Input validation and sanitization
- CORS protection
- Error message sanitization

## Development

Run in development mode with auto-restart:
```bash
npm run dev
```

## 🚀 Deployment

This API is ready for deployment to various platforms. Detailed deployment guides are available:

- **[Render Deployment Guide](./DEPLOYMENT_GUIDE.md)** - Complete guide for deploying to Render with MongoDB Atlas
- **[React Integration Guide](./REACT_INTEGRATION.md)** - Comprehensive guide for using this API with React

### Quick Deploy to Render

1. Push your code to GitHub
2. Connect your GitHub repo to [Render](https://render.com/)
3. Set up MongoDB Atlas (free tier)
4. Configure environment variables in Render
5. Deploy and test

Detailed instructions with screenshots are in the [Deployment Guide](./DEPLOYMENT_GUIDE.md).

## 📱 React Integration

This API is designed to work seamlessly with React applications. The [React Integration Guide](./REACT_INTEGRATION.md) includes:

- Complete setup instructions
- Pre-built React hooks and services
- Example components (Login, Register, Blog CRUD)
- Error handling and authentication
- Production deployment tips

### Quick React Setup

```bash
# Install in your React project
npm install axios

# Set environment variable
REACT_APP_API_URL=https://your-deployed-api.onrender.com/api
```

See the [React Integration Guide](./REACT_INTEGRATION.md) for complete implementation.

## 📚 API Documentation

Once deployed, visit your API's documentation endpoint for interactive docs:
- **Live Documentation**: `YOUR_API_URL/api/docs`
- **Health Check**: `YOUR_API_URL/api/health`

## 🛡️ Production Considerations

- **Database**: Use MongoDB Atlas for production (included in deployment guide)
- **Environment Variables**: Secure JWT secrets and database credentials
- **CORS**: Configure for your specific React app domains
- **Monitoring**: Set up health checks and error tracking
- **Rate Limiting**: Consider adding rate limiting for production use

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you need help:
1. Check the [Deployment Guide](./DEPLOYMENT_GUIDE.md) for deployment issues
2. Check the [React Integration Guide](./REACT_INTEGRATION.md) for frontend integration
3. Visit your deployed API's documentation at `/api/docs`
4. Open an issue for bugs or feature requests

## License

ISC License
