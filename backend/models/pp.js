import { MongoClient } from 'mongodb';

const client = new MongoClient("mongodb+srv://sonusoam08_db_user:suhanisoam1234@cluster0.vkwaqt4.mongodb.net/?appName=cluster0");

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}