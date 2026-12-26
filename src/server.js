const http = require("node:http");
const calculator = require("./calculator");

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json",
  });
  response.end(JSON.stringify(body));
}

function createServer() {
  return http.createServer((request, response) => {
    const url = new URL(request.url, "http://localhost");
    const operation = url.pathname.slice(1);

    if (!Object.prototype.hasOwnProperty.call(calculator, operation)) {
      sendJson(response, 404, { error: "Not found" });
      return;
    }

    const a = url.searchParams.get("a");
    const b = url.searchParams.get("b");

    if (a === null || b === null) {
      sendJson(response, 400, { error: "Both a and b parameters are required" });
      return;
    }

    try {
      const result = calculator[operation](a, b);
      sendJson(response, 200, { result });
    } catch (error) {
      sendJson(response, 400, { error: error.message });
    }
  });
}

module.exports = { createServer };
