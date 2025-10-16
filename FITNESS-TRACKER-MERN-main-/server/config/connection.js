const mongoose = require("mongoose");

mongoose.set("strictQuery", false);

// Connect directly to Atlas with URL-encoded password
mongoose.connect(
  "mongodb+srv://dishahambire26_db_user:Disha%401905@cluster0.php5lgb.mongodb.net/fittrack",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
)
.then(() => console.log("✅ MongoDB connected successfully"))
.catch((err) => console.log("❌ MongoDB connection error:", err));

module.exports = mongoose.connection;


