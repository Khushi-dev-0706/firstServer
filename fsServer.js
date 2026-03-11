/*const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

  if (req.url === "/read-employee") {

    fs.readFile("employeeData.txt", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("File not found");
        return;
      }

      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end(data);
    });

  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Route not found");
  }
});

const PORT = 3000;
server.listen(PORT, () => {
   console.log(Server is running on http://localhost:${PORT});
});*/

//, null, 2

//write the data to empData.jason formate
/*const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    if (req.url === "/write-employee") {

        //JSON data (javasctript object)
        const employeeData = {
            name: "Khushi",
            age: 30,
            department: "IT"
        };
        fs.writeFile("empData.json", JSON.stringify(employeeData), (err) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Error writing file");
                return;
            }
            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end(JSON.stringify({message:"Employee JSON written successfully "}));
        });
    } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not Found");
    }
});
 server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000/write-employee");
});*/

const http = require("http");
const fs = require("fs");
const server = http.createServer((req, res) => {
    if (req.url === "/read") {
        fs.readFile("empData.json", "utf-8", (err, data) => {
          if (err) {
            res.writeHead(500, { "Content-Type": "text/plain" });
            res.end("File not found");
            return;
          }
          const employee = JSON.parse(data);
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(employee));
        });
      } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Route not found");
      }
    });
    
    const PORT = 3000;
    server.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}/read`);
    });