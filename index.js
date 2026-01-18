const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

const uri =`mongodb+srv://${process.env.DB_NAME}:${process.env.DB_PASSWORD}@cluster0.zpccury.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    const db = client.db("organic-db");
    const itemsCollection = db.collection("rizq-db"); // Apnar collection er naam

    console.log("Successfully connected to MongoDB!");

    // ১. Sob item fetch kora
    app.get('/items-list', async (req, res) => {
      const result = await itemsCollection.find().toArray();
      res.send(result);
    });

    // ২. ID diye specific item fetch kora (Item Details er jonno)
    app.get('/items-list/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await itemsCollection.findOne(query);
      res.send(result);
    });

  } catch (error) {
    console.error("MongoDB Error:", error);
  }
}
run().catch(console.dir);

app.get('/', (req, res) => {
  res.send('Organic Rizq Server is running...');
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});