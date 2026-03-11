console.log("Hello from my first JS file!");



const http = require("http"); //import

const server = http.createServer((req, res) => {
    res.end("Hello World! this is our first server\n");
});

const PORT = 3056;
server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
