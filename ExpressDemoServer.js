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
    res.sendFile(path.join(__dirname, 'empData.json'));
});
app.get('/contact', (req, res) => {
    res.json({ name: "John", age: 30 });
});
app.post('/add', (req, res) => {0
    res.send('Form submitted!');
});
app.put('/update', (req, res) => {
    res.send('Data updated!');
});
app.delete('/delete', (req, res) => {
    res.send('Data deleted!');
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}`);
});