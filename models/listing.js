const mongoose= require('mongoose');
const Schema= mongoose.Schema;
const Review= require("./reviews.js");

const listingSchema= new Schema({
    title:
    {
        type:String,
        required:true,
    },
    description:String,
    image: {
    url: String,
    filename: String,
},
    price:Number,
    location:String,
    country:String,
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    }
        },
{ timestamps: true });

//creating middleware for deleting reviews when a listing is deleted
listingSchema.post("findOneAndDelete", async function (listing) {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
});

//creating a db schema name Listing
const Listing= mongoose.model("Listing", listingSchema);

module.exports= Listing;