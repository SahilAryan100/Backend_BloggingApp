var express = require("express");
const dbConfig = require("./Configurations/db.config");
var app = express();
const bodyParser = require("body-parser");
const userRouter = require("./Routers/user.router");
const articleRouter = require("./Routers/article.router");
const commentRouter = require("./Routers/comment.router");
// middlewares
app.use(bodyParser.json());
app.get("/", (req, res) => {
  res.json({
      message: "Server is running!!",
      endpoint: ["/api/v1/user", "/api/v1/article", "/api/v1/comment"],
    });
});

app.use("/api/v1/user", userRouter);
app.use("/api/v1/article", articleRouter);
app.use("/api/v1/comment", commentRouter);

app.listen("5001", async () => {
  console.log("Listening to the port 5001");
  await dbConfig();
});
