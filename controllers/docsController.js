// @desc    Get API documentation
// @route   GET /api/docs
// @access  Public
const getApiDocs = (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}/api`;
  
  const documentation = {
    title: "Blog API Documentation",
    version: "1.0.0",
    description: "A complete REST API for a blog platform with user authentication and blog management",
    baseUrl: baseUrl,
    
    authentication: {
      type: "JWT (JSON Web Token)",
      header: "Authorization: Bearer <token>",
      tokenExpiry: "7 days",
      note: "Include the JWT token in the Authorization header for protected routes"
    },
    
    endpoints: {
      users: {
        register: {
          method: "POST",
          url: `${baseUrl}/register`,
          description: "Register a new user",
          authentication: false,
          body: {
            username: "string (3-30 chars, alphanumeric)",
            email: "string (valid email)",
            password: "string (min 6 chars)"
          },
          response: {
            success: true,
            message: "User registered successfully",
            data: {
              user: {
                _id: "user_id",
                username: "johndoe",
                email: "john@example.com",
                createdAt: "2023-01-01T00:00:00.000Z",
                updatedAt: "2023-01-01T00:00:00.000Z"
              },
              token: "jwt_token_here"
            }
          }
        },
        
        login: {
          method: "POST",
          url: `${baseUrl}/login`,
          description: "Login user and get JWT token",
          authentication: false,
          body: {
            email: "string (valid email)",
            password: "string"
          },
          response: {
            success: true,
            message: "Login successful",
            data: {
              user: {
                _id: "user_id",
                username: "johndoe",
                email: "john@example.com",
                createdAt: "2023-01-01T00:00:00.000Z",
                updatedAt: "2023-01-01T00:00:00.000Z"
              },
              token: "jwt_token_here"
            }
          }
        },
        
        profile: {
          method: "GET",
          url: `${baseUrl}/profile`,
          description: "Get current user profile",
          authentication: true,
          response: {
            success: true,
            data: {
              user: {
                _id: "user_id",
                username: "johndoe",
                email: "john@example.com",
                createdAt: "2023-01-01T00:00:00.000Z",
                updatedAt: "2023-01-01T00:00:00.000Z"
              }
            }
          }
        }
      },
      
      blogs: {
        createBlog: {
          method: "POST",
          url: `${baseUrl}/blogs`,
          description: "Create a new blog post",
          authentication: true,
          body: {
            title: "string (3-200 chars)",
            content: "string (min 10 chars)"
          },
          response: {
            success: true,
            message: "Blog created successfully",
            data: {
              blog: {
                _id: "blog_id",
                title: "My First Blog Post",
                content: "This is the content...",
                author: {
                  _id: "user_id",
                  username: "johndoe",
                  email: "john@example.com"
                },
                slug: "my-first-blog-post-1234567890",
                createdAt: "2023-01-01T00:00:00.000Z",
                updatedAt: "2023-01-01T00:00:00.000Z"
              }
            }
          }
        },
        
        getAllBlogs: {
          method: "GET",
          url: `${baseUrl}/blogs?page=1&limit=10`,
          description: "Get all blog posts with pagination",
          authentication: false,
          queryParams: {
            page: "number (default: 1)",
            limit: "number (default: 10, max: 50)"
          },
          response: {
            success: true,
            data: {
              blogs: "array of blog objects",
              pagination: {
                currentPage: 1,
                totalPages: 5,
                totalBlogs: 50,
                hasNext: true,
                hasPrev: false
              }
            }
          }
        },
        
        getBlogById: {
          method: "GET",
          url: `${baseUrl}/blogs/:id`,
          description: "Get a specific blog post by ID",
          authentication: false,
          response: {
            success: true,
            data: {
              blog: "blog object with author details"
            }
          }
        },
        
        updateBlog: {
          method: "PUT",
          url: `${baseUrl}/blogs/:id`,
          description: "Update a blog post (author only)",
          authentication: true,
          body: {
            title: "string (3-200 chars)",
            content: "string (min 10 chars)"
          },
          response: {
            success: true,
            message: "Blog updated successfully",
            data: {
              blog: "updated blog object"
            }
          }
        },
        
        deleteBlog: {
          method: "DELETE",
          url: `${baseUrl}/blogs/:id`,
          description: "Delete a blog post (author only)",
          authentication: true,
          response: {
            success: true,
            message: "Blog deleted successfully"
          }
        },
        
        getMyBlogs: {
          method: "GET",
          url: `${baseUrl}/blogs/user/my-blogs?page=1&limit=10`,
          description: "Get current user's blog posts",
          authentication: true,
          queryParams: {
            page: "number (default: 1)",
            limit: "number (default: 10, max: 50)"
          },
          response: {
            success: true,
            data: {
              blogs: "array of user's blog objects",
              pagination: "pagination object"
            }
          }
        },
        
        getUserBlogs: {
          method: "GET",
          url: `${baseUrl}/blogs/user/:userId?page=1&limit=10`,
          description: "Get blog posts by a specific user",
          authentication: false,
          queryParams: {
            page: "number (default: 1)",
            limit: "number (default: 10, max: 50)"
          },
          response: {
            success: true,
            data: {
              blogs: "array of user's blog objects",
              pagination: "pagination object"
            }
          }
        }
      }
    },
    
    errorHandling: {
      format: {
        success: false,
        message: "Error description"
      },
      commonErrors: {
        400: "Bad Request - Invalid input data",
        401: "Unauthorized - Invalid or missing token",
        403: "Forbidden - Access denied",
        404: "Not Found - Resource not found",
        500: "Internal Server Error - Server error"
      }
    },
    
    reactIntegration: {
      setup: {
        install: "npm install axios",
        baseUrl: "Create an axios instance with base URL",
        authentication: "Store JWT token in localStorage or state management"
      },
      
      exampleCode: {
        axiosSetup: `
// api.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});

export default api;`,

        authService: `
// authService.js
import api from './api';

export const authService = {
  register: async (userData) => {
    const response = await api.post('/register', userData);
    if (response.data.success) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/login', credentials);
    if (response.data.success) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
    }
    return response.data;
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
    const response = await api.get('/profile');
    return response.data;
  }
};`,

        blogService: `
// blogService.js
import api from './api';

export const blogService = {
  getAllBlogs: async (page = 1, limit = 10) => {
    const response = await api.get(\`/blogs?page=\${page}&limit=\${limit}\`);
    return response.data;
  },

  getBlogById: async (id) => {
    const response = await api.get(\`/blogs/\${id}\`);
    return response.data;
  },

  createBlog: async (blogData) => {
    const response = await api.post('/blogs', blogData);
    return response.data;
  },

  updateBlog: async (id, blogData) => {
    const response = await api.put(\`/blogs/\${id}\`, blogData);
    return response.data;
  },

  deleteBlog: async (id) => {
    const response = await api.delete(\`/blogs/\${id}\`);
    return response.data;
  },

  getMyBlogs: async (page = 1, limit = 10) => {
    const response = await api.get(\`/blogs/user/my-blogs?page=\${page}&limit=\${limit}\`);
    return response.data;
  },

  getUserBlogs: async (userId, page = 1, limit = 10) => {
    const response = await api.get(\`/blogs/user/\${userId}?page=\${page}&limit=\${limit}\`);
    return response.data;
  }
};`
      }
    }
  };
  
  res.status(200).json(documentation);
};

// @desc    Get health status
// @route   GET /api/health
// @access  Public
const getHealthStatus = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Blog API is running successfully!',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development'
  });
};

module.exports = {
  getApiDocs,
  getHealthStatus
};
