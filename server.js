// 1. Dependencies
const express = require('express');
const path = require('path');

// import routes
const indexRoutes = require('./routes/indexRoutes');

// 2. Instantiations
const app = express();
const port = 3000;

// 3. Configurations
app.set('view engine', 'pug'); // setting pug as the view engine
app.set('views', path.join(__dirname, 'views')); // specifying the views directory

// 4. Middlewares
app.use(express.urlencoded({extended : false}));

app.use(express.static(path.join(__dirname, 'public')));

// // 5. Routes
// app.get('/', (req, res) => {
//     res.sendFile(__dirname + '/html/landing.html');
// });

app.use('/', indexRoutes);  // use imported routes

// handling non-existent routes
app.use((req, res) => {
  res.status(404).send('Oops! Route Not Found.');
});

// 6. Bootstrapping server
//should always be the last line in your file
app.listen(port, () => console.log(`listening on port ${port}`));