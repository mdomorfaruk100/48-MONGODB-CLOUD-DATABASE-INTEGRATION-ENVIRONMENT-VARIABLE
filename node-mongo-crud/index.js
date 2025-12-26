const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express();

app.use(cors());
app.use(bodyParser.json())

const client = new MongoClient(uri);

client.connect().then((client)=>{
    const collection = client.db('Organicdb').collection('products');
    console.log(collection)
})

app.get('/', (req, res)=>{
    res.send('Hello World');
})

app.listen(3000, ()=>console.log('Listening to port 3000'));
