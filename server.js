import { readFile } from 'node:fs'
import { createServer } from 'node:http'

const server = createServer((req, res) => {
    res.end("Server Running")
    console.log(req.method)

})
 
server.listen(3000, console.log("Server running in port 3000"))