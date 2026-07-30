const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs')


app.get('/', (req, res) => {
  res.render('index');
});

app.get('/about', (req, res) => {
  res.render('about');
});


// // Catch-all 404
app.use((req, res) => {
  res.status(404).render('404');
});

const PORT = 8080;

app.listen(PORT, () => {
  console.log(`Server is running at port: ${PORT}`);
});