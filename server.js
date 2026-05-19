//Depnedcies
const express = require('express');
const { MongoClient } = require('mongodb');
require('dotenv').config();

const app = express();
const port = 3001;
const uri = process.env.MONGO_URI;

app.get('/', async (req, res) => {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    res.status(200).json({ message: "Successfully connected to the database!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to connect to the database." });
  } finally {
    await client.close();
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});


