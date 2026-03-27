import express from 'express';

const app = express();


app.use(express.static('dist'));

// app.get('/', (req, res) => {
//     res.send('Server is ready');
// });

// get a list of 5 jokes
app.get('/api/jokes', (req, res) => {

    const jokes = [
        {
            id: 1,
            author: "Anonymous",
            content: "Why don't scientists trust atoms? Because they make up everything!"
        },
        {
            id: 2,
            author: "Reeti",
            content: "Why did the scarecrow win an award? He was outstanding in his field!"
        },
        {
            id: 3,
            author: "John",
            content: "What do you call fake spaghetti? An impasta!"
        },
        {
            id: 4,
            author: "Alice",
            content: "Why did the math book look sad? Because it had too many problems."
        },
        {
            id: 5,
            author: "David",
            content: "How does a penguin build its house? Igloos it together!"
        }
    ];

    res.json(jokes);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`server at http://localhost:${port}`);
});