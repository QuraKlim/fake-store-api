var express = require("express");
var fetch = require("node-fetch").default;
var cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const TARGET_API = "https://dummyjson.com";

app.get("/api/*", async (req, res) => {
  try {
    const apiPath = req.originalUrl.replace("/api", "");
    const targetUrl = TARGET_API + apiPath;
    console.log(targetUrl)

    const response = await fetch(targetUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: req.headers.authorization || "",
      },
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(500).json({ error: "Proxy failed" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));