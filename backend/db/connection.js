import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Prevents strictQuery warning in Mongoose 7+
    mongoose.set("strictQuery", true);

    const conn = await mongoose.connect("mongodb://localhost:27017/productstore", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
