const Listing = require('../models/listing');

module.exports.index = async (req, res)=>{
    const allListings= await Listing.find({});
    //console.log(allListings);
    res.render("listings/index.ejs", {allListings});
}

module.exports.renderNewForm= async (req, res)=>{
    res.render("listings/new.ejs");
}

module.exports.editform= async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "listing not found");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url; // Store the original image URL
    originalImageUrl = originalImageUrl.replace("/upload/", "/upload/w_300,c_fill/"); // Resize the image to 300x300
    res.render("listings/edit.ejs", { listing, originalImageUrl });
}

module.exports.showListing= async (req, res)=>{
    let {id}= req.params;
    const listing= await Listing.findById(id)
    .populate({path: "reviews", populate: {path: "author", select: "username"}},)
    .populate("owner");
    if(!listing){
        req.flash("error", ("listing not found"));
        return res.redirect("/listings");
    }
    // console.log(listing);
    res.render("listings/show.ejs", {listing});
}

module.exports.createListing= async (req, res, next)=>{
    let url = req.file.path;
    let filename = req.file.filename;
    console.log(url, "\n", filename);
        const newListing= new Listing(req.body.listing);
        newListing.image= { url, filename };
        newListing.owner= req.user._id;
        await newListing.save();
        req.flash("success", "New Listing created");
        // console.log("5. LISTING SAVED TO MONGODB");
        res.redirect("/listings");
    }

module.exports.updateListing= async(req, res)=>{
    let { id }= req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});
    if (typeof req.file !== 'undefined'){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image= { url, filename };
        await listing.save();
    }
    req.flash("success", "Listing Updated");
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing= async (req, res)=>{
    let { id }= req.params;
    let deletedItem= await Listing.findByIdAndDelete(id);
    console.warn(`Deleted item: ${deletedItem}`);
    req.flash("success", "Listing Deleted");
    res.redirect(`/listings`);
}