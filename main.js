const express = require("express");
const sequelize = require("./config/database.js");

const app = express();
const PORT = 3000;

app.use(express.json());

require("./models/associations.js");

const userRoutes = require("./routes/user.routes.js");
const postRoutes = require("./routes/post.routes.js");
const commentRoutes = require("./routes/comment.routes.js");


app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/comments", commentRoutes);

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Database Synced Successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("Database Error:", error);
  });
