const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/rentout";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}


const initDB = async () => {
  try {
    // clear old data
    await Listing.deleteMany({});

    // CONVERT IMAGE OBJECT → STRING
    const fixedListings = initData.data.map(el => ({
      title: el.title,
      description: el.description,
      image: el.image?.url || "",   // use url from object
      price: el.price,
      location: el.location,
      country: el.country
    }));

    // 3. insert corrected data
    await Listing.insertMany(fixedListings);

    console.log("data was initialized");

  } catch (err) {
    console.log("Initialization error =", err.message);
  }
};

initDB();
