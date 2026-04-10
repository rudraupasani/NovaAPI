const express = require("express");
const dotenv = require("dotenv").config();
const cors = require("cors");
const app = express();
const cron = require("node-cron");
const https = require("https");

const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Import routes
const userRoutes = require("./routes/userRoute");
const productRoutes = require("./routes/productRoute");
const postRoutes = require("./routes/postRoute");
const todoRoutes = require("./routes/todoRoute");
const commentRoutes = require("./routes/commentRoute");
const orderRoutes = require("./routes/orderRoute");
const imageRoutes = require("./routes/imageRoute");
const customRoutes = require("./routes/customRoute");

// Advanced API Middleware
app.use("/api", (req, res, next) => {
  // Simulate Real API Headers
  res.setHeader("X-Powered-By", "NovaAPI Engine");
  res.setHeader("X-RateLimit-Limit", "1000");
  res.setHeader("X-RateLimit-Remaining", "999");
  
  // Latency Simulation via ?delay=ms
  const delay = parseInt(req.query.delay) || 0;
  if (delay > 0) {
    setTimeout(next, Math.min(delay, 10000)); // Cap at 10 seconds
  } else {
    next();
  }
});

// Define routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/todos", todoRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/images", imageRoutes);
app.use("/api/custom", customRoutes);

// New Page Routes
app.get("/create", (req, res) => {
  res.render("create");
});

// Index route
app.get("/", (req, res) => {
  res.render("index");
});

// Other valid routes
app.get("/documentation", (req, res) => {
  res.render("documentation");
});

app.get("/about", (req, res) => {
  res.render("about");
});

// Keep-alive job (runs every 12 minutes)
cron.schedule("*/12 * * * *", async () => {
  try {
    const url = `https://novaapi-rudra.vercel.app/api/users`;
    https.get(url, (res) => {
      console.log(`[CRON] Pinged ${url} to keep server alive`);
    }).on('error', (err) => {
      console.error("[CRON] Error pinging server:", err);
    });
  } catch (err) {
    console.error("[CRON] Error pinging server:", err);
  }
});

cron.schedule("*/6 * * * *", async () => {
  try {
    const url = `https://novaapi-rudra.vercel.app/api/users/1`;
    https.get(url, (res) => {
      console.log(`[CRON] Pinged ${url} to keep server alive`);
    }).on('error', (err) => {
      console.error("[CRON] Error pinging server:", err);
    });
  } catch (err) {
    console.error("[CRON] Error pinging server:", err);
  }
});

// 404 PAGE NOT FOUND
app.use((req, res) => {
  res.status(404).render("noroute");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
