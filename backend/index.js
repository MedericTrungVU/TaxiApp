// hire a manager
const express = require('express')
const app = express()
const server = require('http').createServer(app)
const io = require('socket.io')(server)
const port = 3000

// set middleware rules
    // app.use(function(req, res, next) {

    // })

// // routing
    // app.get('/', function(req, res){
    //     res.send('something')
    // })

let socketOnDriver = null
let socketOnPassenger = null

io.on('connection', socket => {
    console.log("a user connected :D")
    socket.on("taxiRequest", routeResponse => {
        console.log("socket on Passenger")
        socketOnPassenger = socket
        socketOnDriver != null && socketOnDriver.emit("requestForATaxi", routeResponse)
    });
    
    socket.on("lookingForPassengers", () => {
        console.log("socket on Driver")
        socketOnDriver = socket
    });

    socket.on("driverLocation", driverLocation => {
        console.log('---------------------------')
        console.log(driverLocation)
        socketOnPassenger && socketOnPassenger.emit("locationOfDriver", driverLocation)
    })
})

// open port
        // app.listen(3000, function(){
        //     console.log('Some other things')
        // })
server.listen(port, () => {
    console.log("server running on port: " + port)
})
