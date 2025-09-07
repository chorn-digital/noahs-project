const express = require('express')
const router = express.Router()
const {
    queryRoskilde,
    queryMenyHerning,
    queryMenyBagsaerd,
    queryCoworkingNoahs,
    updateTime
} = require("../service/NoahsSqlService")

router.get("/", (req, res) => {
    res.send(
        {
            name: "Noahs Service"
        }
    );
});

router.get("/roskilde", async (req, res) => {
    const response = await queryRoskilde()

    if (response.status) {
        res.statusCode = 200
        res.json(response)
        return
    }

    res.statusCode = 422
    res.json(response)
});

router.get("/menyBagsaerd", async (req, res) => {
    const response = await queryMenyBagsaerd()

    if (response.status) {
        res.statusCode = 200
        res.json(response)
        return
    }

    res.statusCode = 422
    res.json(response)
});

router.get("/menyHerning", async (req, res) => {
    const response = await queryMenyHerning()

    if (response.status) {
        res.statusCode = 200
        res.json(response)
        return
    }

    res.statusCode = 422
    res.json(response)
});

router.get("/coworkingNoahs", async (req, res) => {
    const response = await queryCoworkingNoahs()

    if (response.status) {
        res.statusCode = 200
        res.json(response)
        return
    }

    res.statusCode = 422
    res.json(response)
});

router.post("/updateTimeSheet", async (req, res) => {
    const response = await updateTime(req.body)

    if (response.status) {
        res.statusCode = 200
        res.json(response)
        return
    }

    res.statusCode = 422
    res.json(response)
});

module.exports = router