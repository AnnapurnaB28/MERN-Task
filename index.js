const express = require("express");
const app = express();

app.use(express.static("public"));

app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.render("home.ejs");
});

app.get("/about", (req, res) => {

    const emp = {
        id: 1,
        name: "<em>Annapurna Bichchal</em>",
        skill: "React",
        Address: "Solapur",
        heading: "About us Page",
    };

    res.render("about.ejs", { data: emp });
});

app.use((req, res) => {
    res.send("<h1>404 Page Not Found</h1>");
});

const PORT = 3000;
const HOST = "127.0.0.1";

app.listen(PORT, HOST, () => {
    console.log(`Server is up on http://${HOST}:${PORT}`);
});