const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { MongoClient, ObjectId } = require('mongodb');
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
    });

    app.get('/product/:id', (req, res)=>{
        const productId = req.params.id;
        collection.find({_id: new ObjectId(productId)}).toArray().then(product => {
            res.send(product[0]);
        })

    })
    app.post('/addProduct', (req, res) => {
        const product = req.body;
        collection.insertOne(product).then(result => {
            console.log('data added successfully');
            res.send('success');
        })
    })

    app.patch('/update/:id', (req, res)=>{
        collection.updateOne({_id:new ObjectId(req.params.id)}, {$set:{price: req.body.price, quantity: req.body.quantity}}).then(result => {
            console.log(result);
            res.send(result);
        })
    })

    app.delete('/delete/:id', (req, res) => {
        const productId = req.params.id;
        collection.deleteOne({_id:  new ObjectId(productId)}).then((result)=>{
            if(result.deletedCount === 1){
                const message = 'Deleted Successfull!';
                console.log(message);
                res.json(message);
            }else{
                const message = 'No Deleted Successfull!';
                console.log(message);
                res.json(message);
            }
        })
    })
})

app.get('/', (req, res)=>{
    res.sendFile(__dirname + '/index.html');
})

app.listen(3000, ()=>console.log('Listening to port 3000'));
