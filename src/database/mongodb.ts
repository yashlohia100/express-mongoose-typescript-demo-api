import { connect } from 'mongoose';

export async function connectToDatabase() {
  try {
    await connect('mongodb://127.0.0.1:27017/myapp');
    console.log('Connected to MongoDB...');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
}
