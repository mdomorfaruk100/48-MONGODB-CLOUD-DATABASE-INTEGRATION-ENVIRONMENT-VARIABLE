const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { MongoClient } = require('mongodb');
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:false}));

const client = new MongoClient(uri);

client.connect().then((client)=>{
    console.log('client is connected');
    const collection = client.db('Organicdb').collection('products')
    app.get('/products', async (req, res)=>{
        const products = await collection.find({}).toArray();
        res.send(products);
    })
    app.post('/addProduct', (req, res) => {
        const product = req.body;
        collection.insertOne(product).then(result => {
            console.log('data added successfully');
            res.send('success');
        })
    })
})

app.get('/', (req, res)=>{
    res.sendFile(__dirname + '/index.html');
})

app.listen(3000, ()=>console.log('Listening to port 3000'));
