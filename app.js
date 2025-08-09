const express = require("express");
const config = require("./config/config.js");
const http = require("http");
const path = require("path");
const socketIo = require("socket.io");

const app = express();
const PORT = config.PORT;

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));



const server = http.createServer(app);
const io = socketIo(server);

io.on("connection", (socket) => {
    socket.on("send-message", (data) => {
        io.emit("receive-location", { id: socket.id, ...data });
    })
    console.log("socket io connected to successfully");

    socket.on("disconnect", () => {
        io.emit("user-disconnected", socket.id)
    });
});

app.get("/", (req, res) => {
    res.render("index");
});

server.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});