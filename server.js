const express = require("express");
const fetch = require("node-fetch").default;
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const TARGET_API = "https://dummyjson.com";

app.all("/api/*", async (req, res) => {
  console.log("api")
  try {
    const apiPath = req.originalUrl.replace("/api", "");
    const targetUrl = TARGET_API + apiPath;

    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        "Content-Type": "application/json",
        Authorization: req.headers.authorization || "",
      },
      body:
        req.method !== "GET" && req.method !== "HEAD"
          ? JSON.stringify(req.body)
          : undefined,
    });

    const data = await response.text();
    res.status(response.status).send(data);
  } catch (err) {
    console.error("Proxy API error:", err);
    res.status(500).json({ error: "Proxy failed" });
  }
});

app.get("/images", async (req, res) => {
  try {
    const imageUrl = req.query.imagepath;
    if (!imageUrl) return res.status(400).send("url query parameter is required");

    const response = await fetch(imageUrl);
    const contentType = response.headers.get("content-type") || "image/jpeg";
    res.setHeader("Content-Type", contentType);

    const buffer = await response.buffer();
    res.send(buffer);
  } catch (err) {
    console.error("Proxy Image error:", err);
    res.status(500).send("Failed to fetch image");
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, "0.0.0.0", () => console.log(`Proxy server running on port ${PORT}`));