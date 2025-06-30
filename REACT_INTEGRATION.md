# React Integration Guide for Blog API

This guide will help you integrate the Blog API with your React application.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install axios
```

### 2. Set Up Environment Variables

Create a `.env` file in your React app root:

```env
REACT_APP_API_URL=http://localhost:3000/api
# For production: REACT_APP_API_URL=https://your-deployed-api.onrender.com/api
```

### 3. Create API Service

Create a `src/services/api.js` file:

```javascript
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

## 🔐 Authentication Service

Create `src/services/authService.js`:

```javascript
import api from './api';

export const authService = {
  register: async (userData) => {
    try {
      const response = await api.post('/register', userData);
      if (response.data.success) {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Registration failed' };
    }
  },

  login: async (credentials) => {
    try {
      const response = await api.post('/login', credentials);
      if (response.data.success) {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Login failed' };
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  getProfile: async () => {
    try {
      const response = await api.get('/profile');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch profile' };
    }
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};
```

## 📝 Blog Service

Create `src/services/blogService.js`:

```javascript
import api from './api';

export const blogService = {
  getAllBlogs: async (page = 1, limit = 10) => {
    try {
      const response = await api.get(`/blogs?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch blogs' };
    }
  },

  getBlogById: async (id) => {
    try {
      const response = await api.get(`/blogs/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch blog' };
    }
  },

  createBlog: async (blogData) => {
    try {
      const response = await api.post('/blogs', blogData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create blog' };
    }
  },

  updateBlog: async (id, blogData) => {
    try {
      const response = await api.put(`/blogs/${id}`, blogData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update blog' };
    }
  },

  deleteBlog: async (id) => {
    try {
      const response = await api.delete(`/blogs/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete blog' };
    }
  },

  getMyBlogs: async (page = 1, limit = 10) => {
    try {
      const response = await api.get(`/blogs/user/my-blogs?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch your blogs' };
    }
  },

  getUserBlogs: async (userId, page = 1, limit = 10) => {
    try {
      const response = await api.get(`/blogs/user/${userId}?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch user blogs' };
    }
  }
};
```

## 🎣 React Hooks

### Custom Auth Hook

Create `src/hooks/useAuth.js`:

```javascript
import { useState, useEffect, createContext, useContext } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = authService.getCurrentUser();
    
    if (token && userData) {
      setUser(userData);
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials);
      setUser(response.data.user);
      setIsAuthenticated(true);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const response = await authService.register(userData);
      setUser(response.data.user);
      setIsAuthenticated(true);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
```

### Custom Blog Hook

Create `src/hooks/useBlog.js`:

```javascript
import { useState, useEffect } from 'react';
import { blogService } from '../services/blogService';

export const useBlog = (blogId) => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (blogId) {
      fetchBlog();
    }
  }, [blogId]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      const response = await blogService.getBlogById(blogId);
      setBlog(response.data.blog);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { blog, loading, error, refetch: fetchBlog };
};

export const useBlogs = (page = 1, limit = 10, userId = null) => {
  const [blogs, setBlogs] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBlogs();
  }, [page, limit, userId]);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      let response;
      
      if (userId === 'me') {
        response = await blogService.getMyBlogs(page, limit);
      } else if (userId) {
        response = await blogService.getUserBlogs(userId, page, limit);
      } else {
        response = await blogService.getAllBlogs(page, limit);
      }
      
      setBlogs(response.data.blogs);
      setPagination(response.data.pagination);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { 
    blogs, 
    pagination, 
    loading, 
    error, 
    refetch: fetchBlogs 
  };
};
```

## 🛡️ Protected Route Component

Create `src/components/ProtectedRoute.js`:

```javascript
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
```

## 📋 Example Components

### Login Component

```javascript
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      {error && <div className="error">{error}</div>}
      
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />
      
      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
};

export default Login;
```

### Blog List Component

```javascript
import React from 'react';
import { useBlogs } from '../hooks/useBlog';
import { Link } from 'react-router-dom';

const BlogList = () => {
  const { blogs, pagination, loading, error } = useBlogs();

  if (loading) return <div>Loading blogs...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Latest Blogs</h2>
      
      {blogs.map((blog) => (
        <div key={blog._id} className="blog-card">
          <h3>
            <Link to={`/blog/${blog._id}`}>{blog.title}</Link>
          </h3>
          <p>{blog.content.substring(0, 150)}...</p>
          <div className="blog-meta">
            <span>By: {blog.author.username}</span>
            <span>Date: {new Date(blog.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      ))}
      
      {pagination && (
        <div className="pagination">
          <span>
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>
          <span>Total: {pagination.totalBlogs} blogs</span>
        </div>
      )}
    </div>
  );
};

export default BlogList;
```

### Create Blog Component

```javascript
import React, { useState } from 'react';
import { blogService } from '../services/blogService';
import { useNavigate } from 'react-router-dom';

const CreateBlog = () => {
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await blogService.createBlog(formData);
      navigate(`/blog/${response.data.blog._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create New Blog Post</h2>
      {error && <div className="error">{error}</div>}
      
      <input
        type="text"
        name="title"
        placeholder="Blog Title"
        value={formData.title}
        onChange={handleChange}
        required
      />
      
      <textarea
        name="content"
        placeholder="Blog Content"
        value={formData.content}
        onChange={handleChange}
        rows="10"
        required
      />
      
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Blog'}
      </button>
    </form>
  );
};

export default CreateBlog;
```

## 🚀 App Setup

Update your `src/App.js`:

```javascript
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/Login';
import Register from './components/Register';
import BlogList from './components/BlogList';
import CreateBlog from './components/CreateBlog';
import BlogDetail from './components/BlogDetail';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<BlogList />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route 
              path="/create" 
              element={
                <ProtectedRoute>
                  <CreateBlog />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
```

## 🔧 Error Handling

Create `src/utils/errorHandler.js`:

```javascript
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    return error.response.data.message || 'An error occurred';
  } else if (error.request) {
    // Request was made but no response received
    return 'No response from server. Please check your connection.';
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred';
  }
};
```

## 📚 API Reference

All API endpoints return responses in this format:

```javascript
// Success Response
{
  success: true,
  message: "Operation successful",
  data: {
    // Response data here
  }
}

// Error Response
{
  success: false,
  message: "Error description"
}
```

For complete API documentation, visit: `YOUR_API_URL/api/docs`

## 🔒 Security Best Practices

1. **Store JWT tokens securely**: Consider using httpOnly cookies for production
2. **Validate user input**: Always validate on both client and server
3. **Handle token expiration**: Implement automatic token refresh or redirect to login
4. **Use HTTPS in production**: Never send tokens over HTTP
5. **Implement proper error handling**: Don't expose sensitive information in errors

## 🚀 Deployment Tips

1. **Environment Variables**: Set your production API URL in environment variables
2. **CORS Configuration**: Update CORS settings in the API for your deployed React app
3. **Error Boundaries**: Implement React Error Boundaries for better error handling
4. **Loading States**: Always show loading states for better UX
5. **Caching**: Consider implementing caching for better performance

Happy coding! 🎉
