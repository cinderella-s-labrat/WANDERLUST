const mongoose = require("mongoose");
const initData= require ("./data.js");
const Listing= require("../models/listing.js");

const MONGO_URI= "mongodb://127.0.0.1:27017/Wanderlust";

main()
    .then(()=> {
        console.log("Connected to MongoDB")
    })
    .catch((err)=>{
        console.log(err);
    });

async function main(){
    await mongoose.connect(MONGO_URI);
}

const initDB= async()=>{
    await Listing.deleteMany({});
    initData.data= initData.data.map((obj) => ({...obj, owner: '6ab789221df45ebd6dfa2e50'}));
    await Listing.insertMany(initData.data);
    console.log("Data initialized done");
};

initDB();

