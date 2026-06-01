import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const mongoUri = process.env.NODE_ENV === 'production' 
      ? process.env.MONGODB_URI_PROD 
      : process.env.MONGODB_URI;

    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB Connected Successfully');
    return mongoose.connection;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    console.log('⚠️  MongoDB connection failed. App will continue without database.');
    console.log('📝 Please check your MongoDB Atlas credentials in .env file');
    // Don't exit - allow app to run without DB initially
    return null;
  }
};

export default connectDB;
