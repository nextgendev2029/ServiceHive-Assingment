import app from './app';
import { connectDB } from './config/db';
import { env } from './config/env';

const startServer = async () => {
  try {
    // Connect to database
    await connectDB();

    const server = app.listen(env.PORT, () => {
      console.log(`🚀 GigFlow Backend is running in ${env.NODE_ENV} mode on port ${env.PORT}`);
      console.log(`📑 API Documentation: http://localhost:${env.PORT}/api/docs`);
    });

    // Handle Graceful Shutdowns
    const shutdown = (signal: string) => {
      console.log(`📡 Received ${signal}. Shutting down gracefully...`);
      server.close(() => {
        console.log('🚪 Express HTTP server closed.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

  } catch (error) {
    console.error('❌ Failed to launch the server:', error);
    process.exit(1);
  }
};

// Handle Process-Level Crashes
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception thrown:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at Promise:', promise, 'Reason:', reason);
  process.exit(1);
});

startServer();
