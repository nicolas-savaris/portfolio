import express from "express";

const app = express();
const port = 3000;

// Serve static files (CSS, images, JavaScript)
app.use(express.static("public"));

// Set EJS as the view engine
app.set("view engine", "ejs");

// Home route
app.get("/", (req, res) => {
    res.render("index");
});

// Start the server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});