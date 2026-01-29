const express = require("express");
const app = express();
const path = require("path");

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => res.render("home", { title: "Home" }));
app.get("/about", (req, res) => res.render("about", { title: "About Us" }));
app.get("/publications", (req, res) =>
  res.render("publications", { title: "Publications" }),
);
app.get("/contribute", (req, res) =>
  res.render("contribute", { title: "Contribute" }),
);
app.get("/donate", (req, res) => res.render("donate", { title: "Donate" }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);
