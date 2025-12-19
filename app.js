require('dotenv').config();
const express = require('express')
const app = express()
const path = require('path');
const PORT = 4000
const session = require("express-session");
const expresslayout = require("express-ejs-layouts");
const {  createUser, findUserByUsername } = require('./db/queries');
const { title } = require('process');

app.set('view engine', 'ejs');

app.set('views', './views');


app.use(express.static('public'));
app.use(expresslayout);
app.set('layout', 'layout/main');
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: true
}))

const passport = require('./authenticate/passport.js'); 
app.use(passport.initialize());
app.use(passport.session());


app.use((req, res, next) => {
    res.locals.user = req.user || null;
    //console.log("req user", req.user)
    next();
  });

app.use('/', require('./routes/router.js'))

app.listen(PORT, () =>{
    console.log(`Server is running on http://localhost:${PORT}`);
});