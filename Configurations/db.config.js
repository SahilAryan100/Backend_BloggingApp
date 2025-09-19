let mongoose = require("mongoose");

function dbConfig() {
  mongoose.connect("mongodb://localhost:27017/blogDB").then(() => {
    console.log("Connected to DB!");
  });
}
module.exports = dbConfig;
