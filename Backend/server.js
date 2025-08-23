const app = require("./src/app.js");
const connectToDB = require("./src/db/db.js");
const { initSocketServer } = require("./src/socket/socket.server.js");
const { createServer } = require("http");


const httpServer = createServer(app);

initSocketServer(httpServer);
connectToDB();
httpServer.listen(3000, () => {
  console.log("Server is running on port 3000");
});