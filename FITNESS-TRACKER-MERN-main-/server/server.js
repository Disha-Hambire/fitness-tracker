const express = require("express");
const path = require("path");
const routes = require("./routes");
const db = require("./config/connection");

const DEFAULT_PORT = 3001;
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static assets in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/build")));
}

// Uncomment if you want client routing
// app.get('*', (req, res) => {
//   res.sendFile(path.join(__dirname, '../client/build/index.html'));
// });

app.use(routes);

db.once("open", () => {
  let port = process.env.PORT || DEFAULT_PORT;

  const server = app.listen(port, () => {
    console.log(`✅ MongoDB connected successfully`);
    console.log(`🚀 API server running on port ${port}!`);
  });

  // Handle EADDRINUSE error
  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.warn(
        `⚠️ Port ${port} is in use, trying another port...`
      );
      port++;
      server.listen(port);
    } else {
      console.error(err);
    }
  });
});




