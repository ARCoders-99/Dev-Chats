import express from "express"
const router = express.Router()

router.get("/send", (req, res) => {
    res.send("Send messages route")
})

export default router;