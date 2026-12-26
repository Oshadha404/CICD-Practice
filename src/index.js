const http = require("node:http");

const { add } = require("./calculator");

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.url === "/health") {
        res.writeHead(200);

        return res.end(JSON.stringify({
            status: "ok",
            version: process.env.APP_VERSION || "dev"
        }));
    }

    if (req.url === "/") {
        res.writeHead(200);

        return res.end(JSON.stringify({
            message: "Calculator application is running",
            result: add(10, 5)
        }));
    }

    res.writeHead(404);

    res.end(JSON.stringify({
        error: "Not found"
    }));
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});