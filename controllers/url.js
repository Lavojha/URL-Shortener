const { nanoid } = require("nanoid");

const Url = require("../models/url");

async function createShortUrl(req, res) {
    const body=req.body;
    if(!body.url){
        return res.status(400).json({ error: "URL is required" });
    }
        // Check if URL already exists
    const existingUrl = await Url.findOne({
        redirectURL: body.url,
    });

    if (existingUrl) {
        return res.render("home", {
            id: existingUrl.shortId,
        });
    }

    // Create shortId only if not exists
    const shortId = nanoid(8);

    await Url.create({
        shortId: shortId,
        redirectURL: body.url,
        visitedHistory: [],
        createdBy:req.user._id
    });
    
       res.redirect("/");
    // return res.render("home", {
    //     id: shortId,


    // });
}

async function getAnalytics(req, res) {
   const shortId = req.params.shortId;
   const url = await Url.findOne({ shortId }); 
   if(!url){
    return res.status(404).json({ error: "Short URL not found" });
   }
   return res.json({ 
       totalClicks: url.visitedHistory.length,
       analytics: url.visitedHistory
   });
}
module.exports = { createShortUrl, getAnalytics };