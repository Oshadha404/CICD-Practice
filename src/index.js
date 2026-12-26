const { createServer } = require("./server");

const port = Number(process.env.PORT) || 3000;

const server = createServer();

server.listen(port, () => {
  console.log(`Calculator server listening on port ${port}`);
});

module.exports = server;
