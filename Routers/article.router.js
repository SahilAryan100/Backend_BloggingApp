const express = require("express");
const Article = require("../Models/article.schema");
const User = require("../Models/user.schema");
const articleRouter = express.Router();

articleRouter.post("/createArticle", function (req, res) {
  try {
    Article.create(req.body)
      .then((response) => {
        res
          .json({
            Message: "Article is created successfully!!",
            data: response,
          })
          .status(201);
        User.findByIdAndUpdate(
          { _id: response.user },
          {
            $push: { blog: response._id },
          },
          { new: true }
        ).then((response) => {
          console.log(response);
        });
      })
      .catch((err) => {
        res.json({ Message: "Something went wrong!!", error: err });
      });
  } catch (err) {
    res.json({ Message: "Something went wrong!!" });
  }
});

articleRouter.get("/getArticles", function (req, res) {
  try {
    Article.find()
      .then((response) => {
        res.json({
          Message: "Articles are fetched successfully!!",
          data: response,
        });
      })
      .catch((err) => {
        res.json({ Message: "Something went wrong!!", error: err });
      });
  } catch (err) {
    res.json({ Message: "Something went wrong!!", error: err });
  }
});

module.exports = articleRouter;
