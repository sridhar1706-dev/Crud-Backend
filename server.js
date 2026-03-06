const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Database
const dbConfig = require('./config/database.config.js');

mongoose.connect(dbConfig.url)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ DB Error:", err));

// Routes
app.get("/", (req, res) => {
  res.send("User CRUD Backend Running");
});

app.use("/user", require('./app/routes/User'));

const PORT = 8000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
