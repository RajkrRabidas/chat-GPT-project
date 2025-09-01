require("dotenv").config();
const express = require("express")
const authRouter = require("./routes/auth.route")
const chatRouter = require("./routes/chat.route");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const path = require("path")

const app = express()


app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(cookieParser())
app.use(express.static(path.join(__dirname, '../public')))


app.use("/api/auth", authRouter)
app.use("/api/chat", chatRouter)

app.get("*name", (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

module.exports = app