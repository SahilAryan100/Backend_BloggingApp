const { Schema, mongoose } = require("mongoose");

const userSchema = new Schema({
  firstName: {
    type: String,
    required: [true, "Kindly Input the first Name"],
  },
  lastName: {
    type: String,
    required: [true, "Kindly Input the Last Name"],
  },
  email: {
    type: String,
    required: [true, "Kindly Input the email"],
  },
  password: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
  },
blog: [
    {
      type: Schema.Types.ObjectId,
      ref: "Article",
    },
  ],
  role: {
    type: String,
    enum: ["SUPER ADMIN", "ADMIN", "USER"],
    default: "USER",
  },
});
const User = mongoose.model("User", userSchema);
module.exports = User;
