import express, {Express} from "express";
import bodyParser from "body-parser";
import cors from "cors"
import path from "path";

const app: Express = express()
const PORT = 5000;
const router = express.Router()

// Initial Express
app.use(cors({
    origin: [
        "http://localhost:4200",
        "http://localhost:5000",
        "https://noah.onrender.com",
        "https://noahs.chorn.in.th"]
}))
app.use(bodyParser.json({limit: "1000mb"}))
app.use(bodyParser.urlencoded({limit: "1000mb", extended: true}))
app.use(express.static(__dirname + "/public"))

app.listen(PORT, () => {
    console.log(`App running at ${PORT}`)
})