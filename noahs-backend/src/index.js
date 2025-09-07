const express = require("express");
const bodyParser = require('body-parser')
const cors = require('cors')
const PORT = 5000;
const app = express();
const {
    getRoskilde,
    getMenyBagsaerd,
    getMenyHerning,
    getCoworkingNoahs,
    updateTimeSheet
} = require('./service/NoahSheetService')

// Initial Express
app.use(cors({
    origin: [
        "https://noahs-backend.vercel.app/",
        "http://localhost:4200",
        "https://noahs.chorn.in.th"]
}))
app.use(bodyParser.json())
app.use(bodyParser.json({limit: '50mb'}));
app.use(bodyParser.urlencoded({
    limit: '50mb',
    extended: true,
    parameterLimit: 50000
}))

app.get("/api", (req, res) => {
    res.send(
        {
            name: "Noahs Service"
        }
    );
});

app.get("/api/roskilde", async (req, res) => {

    const response = await getRoskilde()

    if (response.status) {
        res.statusCode = 200
        res.json(response)
        return
    }

    res.statusCode = 422
    res.json(response)
});

app.get("/api/menyBagsaerd", async (req, res) => {

    const response = await getMenyBagsaerd()

    if (response.status) {
        res.statusCode = 200
        res.json(response)
        return
    }

    res.statusCode = 422
    res.json(response)
});

app.get("/api/menyHerning", async (req, res) => {

    const response = await getMenyHerning()

    if (response.status) {
        res.statusCode = 200
        res.json(response)
        return
    }

    res.statusCode = 422
    res.json(response)
});

app.get("/api/coworkingNoahs", async (req, res) => {

    const response = await getCoworkingNoahs()

    if (response.status) {
        res.statusCode = 200
        res.json(response)
        return
    }

    res.statusCode = 422
    res.json(response)
});

app.post("/api/updateTimeSheet", async (req, res) => {

    const response = await updateTimeSheet(req.body)

    if (response.isUpdate) {
        res.statusCode = 200
        res.json(response)
        return
    }

    res.statusCode = 422
    res.json(response)
});

app.listen(PORT, () => {
    console.log("Running on port 5000.");
});

module.exports = app
