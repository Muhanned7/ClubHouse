const express = require('express')
const router = express.Router()
const nodemailer = require('nodemailer');
const passport = require('../authenticate/passport.js')
const {  createUser, findUserByUsername, confirmUser, CreateMessage, getMessages } = require('../db/queries');

let passcode = process.env.PASSCODE


router.post('/signin', passport.authenticate('local', {
    successRedirect: '/',
    failureRedirect: '/signin',
    failureFlash: false // Set to true if using connect-flash
}));


router.get('/', async (req, res) => {
    try {
        // Initial load: fetch first 10 messages
        let messages = await getMessages(10, 0); 
        res.render("index", { title: 'Main Page', messages: messages });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading page");
    }
});

// ADD THIS NEW ROUTE for the infinite scroll
router.get('/api/messages', async (req, res) => {
    const limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;
    
    try {
        const messages = await getMessages(limit, offset);
        // Important: Send raw JSON, NOT a rendered page
        res.json(messages); 
    } catch (err) {
        console.error("Database Error:", err);
        res.status(500).json({ error: "Failed to fetch messages" });
    }
});

router.get('/createaccount', (req,res)=>{
    res.render('createaccount',{title:'Create Acccount'})
})

router.post('/createaccount', async (req,res)=>{
    let {username, firstname, lastname, password, confirmpassword} = req.body
    console.log(username, firstname, lastname, password)
    if (password == confirmpassword){
        let name = firstname+ ' ' + lastname
        try{
            
        let userid = await createUser(username,name, password)
        req.session.userid = userid;
        res.redirect('/confirmAccount')
    }catch(error){
        console.error('Error creating account:', error);
            res.render('createaccount', {
                title: 'Create Account',
                error: 'Failed to create account'
            });
    }
    }else{
        res.render('createaccount', {title:'Create Acccount'})
        }
    })

router.get('/confirmAccount', async(req,res)=>{
    res.render('confirmaccount')
})
router.post('/confirmAccount', async(req,res)=>{
    if (req.body.passcode == passcode){
        const userid = req.session.userid
        try{
        await confirmUser(userid)
        res.redirect('/' )
        }
        catch(error){
            console.log('There was an error: ', error)
            res.redirect('/createaccount')
        }
    }

    else{
        res.redirect('/createaccount')
    }

})

router.get('/signin', (req, res)=>{
    res.render('signin',{title:'Sign In'})
})
/*
router.post('/signin', async (req,res)=>{
    let {username, password} = req.body
    let user= await findUserByUsername(username)
    console.log(user.username);
    res.locals.user = user
    passport.authenticate()
    res.render('index', {title:'Members Only'})
})
*/
router.get('/signout', (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        res.redirect('/');
    });
});

router.get('/new_message', async(req, res)=>{
    res.render('CreateMessage')
})

router.post('/createMessage', async(req, res)=>{
    const {message} = req.body
    const userid = req.user.id
    console.log(message, userid)
    try{
    await(CreateMessage(message, userid))
    }
    catch(err){
        console.log("unsuccessful storage: ", err)
    }
    res.redirect('/')
})

module.exports = router