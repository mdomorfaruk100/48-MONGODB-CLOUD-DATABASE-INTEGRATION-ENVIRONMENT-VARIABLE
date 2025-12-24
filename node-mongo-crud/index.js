const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express();

const username = 'mdomorfarukdeveloper988_db_user';
const password = 'MH2iZLf5bDiDNEj9';

app.use(cors());
app.use(bodyParser.json())


const uri = "mongodb+srv://mdomorfarukdeveloper988_db_user:MH2iZLf5bDiDNEj9@cluster0.2xwfxzc.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        await client.connect();
        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        await client.close();
    }
}
run().catch(console.dir);


app.get('/', (req, res)=>{
    res.send('Hello World');
})

app.listen(3000, ()=>console.log('Listening to port 3000'));
