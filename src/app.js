const express = require("express");
const path = require("path");
require("dotenv").config();

const { urlencoded } = express;
const app = express();
const viewsPath = path.join(__dirname, "../views");
const staticPath = path.join(__dirname, "../static");
const port = process.env.PORT || 3000;

app.use("/static", express.static(staticPath));
app.use(express.json());
app.use(urlencoded({ extended: false }));

app.set("view engine", "ejs");
app.set("views", viewsPath);

app.get("/", (req, res) => {
  res.status(200).render("index.ejs");
});

app.get("/signup", (req, res) => {
  res.status(200).render("signup.ejs");
});

app.get("/dashboard", (req, res) => {
  res.status(200).render("dashboard/dashboard.ejs");
});

app.post("/signup", (req, res) => {
  res.redirect(303, "/dashboard");
});

app.post("/login", (req, res) => {
  res.redirect(303, "/dashboard");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`The application started successfully on port ${port}`);
  });
}

module.exports = app;
