// const http = require("http");
// http.createServer((req, res)=> {
//     res.write("Server is ready");
//     res.end();
// })
// .listen(3000);


const express = require("express");
const app = express();


app.get("/", (req, res) => {
    res.send("Server is ready");
});
app.listen(3000, () => {
    console.log("Server is ready console");
})