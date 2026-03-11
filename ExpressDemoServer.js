const express = require('express');
const path = require('path');
const app = express();
app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.get('/about', (req, res) => {
    res.send('This is the about page.');
});
app.get('/file', (req, res) => {
    res.sendFile(path.join(__dirname, 'first.html'));
});
app.get('/jFile', (req, res) => {
    res.sendFile(path.join(__dirname, 'data.json'));
});
app.get('/contact', (req, res) => {
    res.json({ name: "John", age: 30 });
});
app.post('/add', (req, res) => {
    res.send('Form submitted!');
});
app.put('/update', (req, res) => {
    res.send('Data updated!');
});
app.delete('/delete', (req, res) => {
    res.send('Data deleted!');
});
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});