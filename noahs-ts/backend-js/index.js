const express = require("express");
const bodyParser = require('body-parser')
const cors = require('cors')
const PORT = 5000
const app = express()
const router = express.Router()
const path = require('path')

// Initial Express
app.use(cors({
    origin: [
        "http://localhost:4200",
        "http://localhost:5000",
        "https://noah.onrender.com",
        "https://noahs.chorn.in.th"]
}))
app.use(bodyParser.json())
app.use(bodyParser.json({limit: '1000mb'}));
app.use(bodyParser.urlencoded({
    limit: '1000mb',
    extended: true,
    parameterLimit: 50000
}))

app.use(express.static(__dirname + '/public'));
app.use('/api', require('./src/routes/Api'))
app.get("*", (req, res) => {
    res.sendFile(path.resolve(process.cwd(), __dirname + '/public/index.html'))
})

app.listen(PORT, () => {
    console.log(`Running port ${PORT}`);
});

module.exports = router