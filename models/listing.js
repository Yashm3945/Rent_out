const mongoose = require('mongoose');
const Schema = mongoose.Schema;
//created listing schema
const listingSchema = new Schema({
    title : {
        type: String,
        required: true,
    },
    description : String,
    image:{
        type: String,
        default: "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.0&ixid=M3wxMjA3fDB8MHxzzWFyY2h8MTJ8fGdvYVxxbnwwfHx8fA%3D%3D",
        set: (v)=> v==="" ? "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.0&ixid=M3wxMjA3fDB8MHxzzWFyY2h8MTJ8fGdvYVxxbnwwfHx8fA%3D%3D" 
        : v,
    },
    price: Number,
    location: String,
    country: String,
});
//create listing model
const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;