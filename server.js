import dotenv from 'dotenv';
dotenv.config();
import app from './src/app.js';
import connectDB from './src/config/database.js';

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.log('❌ UNCAUGHT EXCEPTION! Shutting down...');
  console.log(err.name, err.message);
  console.log(err.stack);
  process.exit(1);
});

// Connect to database
connectDB();

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log('');
  console.log('='.repeat(60));
  console.log(`🚀 Server running in ${process.env.NODE_ENV} mode`);
  console.log(`📡 Port: ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`💚 Health: http://localhost:${PORT}/api/health`);
  console.log('='.repeat(60));
  console.log('');
  console.log('📋 Available API Endpoints:');
  console.log('  - POST   /api/auth/register      (Register new user)');
  console.log('  - POST   /api/auth/login         (Login user)');
  console.log('  - GET    /api/auth/me            (Get current user - Protected)');
  console.log('  - PUT    /api/auth/me            (Update profile - Protected)');
  console.log('  - PUT    /api/auth/updatepassword (Change password - Protected)');
  console.log('  - POST   /api/auth/addresses     (Add address - Protected)');
  console.log('  - GET    /api/products           (Get all products)');
  console.log('  - GET    /api/products/:id       (Get single product)');
  console.log('  - POST   /api/products           (Create product - Admin)');
  console.log('  - GET    /api/orders/my-orders   (Get user orders - Protected)');
  console.log('  - POST   /api/orders             (Create order - Protected)');
  console.log('');
  console.log('✅ Server is ready to accept requests!');
  console.log('');
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log('');
  console.log('❌ UNHANDLED REJECTION! Shutting down...');
  console.log(err.name, err.message);
  console.log(err.stack);
  server.close(() => {
    process.exit(1);
  });
});

// Handle SIGTERM signal
process.on('SIGTERM', () => {
  console.log('');
  console.log('👋 SIGTERM RECEIVED. Shutting down gracefully...');
  server.close(() => {
    console.log('💥 Process terminated!');
  });
});

// Handle SIGINT signal (Ctrl+C)
process.on('SIGINT', () => {
  console.log('');
  console.log('👋 SIGINT RECEIVED. Shutting down gracefully...');
  server.close(() => {
    console.log('💥 Process terminated!');
    process.exit(0);
  });
});
