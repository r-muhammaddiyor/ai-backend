import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { GoogleGenAI } from "@google/genai"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
})

app.post("/ai", async (req, res) => {

  try {

    const { message } = req.body

    const response = await ai.models.generateContent({

      model: "gemini-3-flash-preview",

      contents: [
        {
          role: "user",
          parts: [
            {
              text: message
            }
          ]
        }
      ]

    })

    const text = response.text

    res.json({
      reply: text
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      error: "AI ishlamadi"
    })

  }

})

app.listen(process.env.PORT, () => {
  console.log("Server ishlayapti")
})