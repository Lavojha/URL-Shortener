const express=require('express');
const path=require('path');
const cookieParser=require('cookie-parser');
const app=express();
const PORT=8000;

const mongoose=require('mongoose');
const connectDB=require('./config');
const {restrictToLoggedInUsersOnly, checkAuth}=require('./middleware/auth');
const Url=require('./models/url');

const urlRoutes=require('./routes/url');
const staticRouter=require('./routes/staticRouter');
const userRoutes=require('./routes/user');


connectDB("mongodb://localhost:27017/short-url")
.then(()=>{
    console.log("Database connected successfully");
})
.catch((error)=>{
    console.error("Database connection error:",error);
});

app.set("view engine","ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());

app.use("/url", restrictToLoggedInUsersOnly, urlRoutes);
app.use("/", checkAuth, staticRouter);
app.use("/user",userRoutes);



app.get("/url/:shortId", async (req, res) => {
  const id = req.params.shortId;
        const url = await Url.findOneAndUpdate(
            { shortId: id },
            {
                $push: {
                    visitedHistory: { timestamp: Date.now() }
                }
            },
        );

        if (!url) {
            return res.status(404).json({ error: "Short URL not found" });
        }

        return res.redirect(url.redirectURL);
});


app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
}
);