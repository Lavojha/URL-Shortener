
const {v4: uuidv4} = require('uuid');
const User = require('../models/user');
const {setUser,getUser} =require('../Service/auth');

async function handleUserSignup(req, res) {
    const { username, email, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
    }
        const user = await User.create({
           username,
           email,
           password,
        });
        return res.redirect("/");
    }
    async function handleUserLogin(req, res) {
    const { email, password } = req.body;
    const userData = await User.findOne({email});
      if (!userData) {
        return res.render("login", { error: "Invalid email or password" });
    }


    if (userData.password !== password) {
        return res.render("login", { error: "Invalid email or password" });
    }
    const sessionId = uuidv4();
    setUser(sessionId, userData);
    res.cookie("uid", sessionId);
    return res.redirect("/");
    }

    module.exports = { handleUserSignup, handleUserLogin };