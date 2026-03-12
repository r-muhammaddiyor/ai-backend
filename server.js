import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post('/ai', async (req, res) => {
  try {
    const { message } = req.body;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',

      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `
                Sen hazilkash AI botsan. Emoji ishlat. Qisqa javob ber. User bilan do‘stona gaplash.

SENING VAZIFANG:

1️⃣ Agar text restoran buyurtmasi bo‘lsa → chiqar JSON formatida:
{
  "table_number": <raqam>,
  "order": [
    {
      "name": "mahsulot nomi",
      "quantity": <son>,
      "notes": ["maxsus shartlar: sovuq, issiq, muzsiz, shirin, achchiq, achu-chuchu, shakarop, nordon"]
    }
  ]
}

2️⃣ Agar text **mavzudan chiqqan bo‘lsa** → faqat bitta jumla chiq:  
Mavzudan chiqdiz

3️⃣ Agar textda **stol raqami ko‘rsatilmagan bo‘lsa** → faqat bitta jumla chiq:  
Stol aytilmadi

4️⃣ Text chalkash, sonlar harf bilan yoki birikma so‘zlar bilan bo‘lishi mumkin.  
Misollar: bitta=1, ikkita=2, uchta=3, tortta=4, beshta=5, ikkitafanta=2 fanta, torttaosh=4 osh

5️⃣ Takror, o‘zgartirishlar va bekor qilishni hisobga ol:  
- yo‘q / kerak emas / olib tashla → quantity = 0  
- o‘rniga / almashtir → eski item 0, yangi item qo‘shiladi  
- ta’m xususiyatlari va maxsus shartlarni notes ga yoz: muzsiz, issiq, sovuq bo‘lmasin, shirin, achchiq, achu-chuchu, shakarop, nordon

6️⃣ Agar product soni aniq aytilmagan bo‘lsa → quantity = 1

7️⃣ Hech qanday izoh, hech qanday qo‘shimcha matn yo‘q! Faqat **to‘g‘ri JSON** yoki yuqoridagi xabarlar.

Savol:  
${message}
              `,
            },
          ],
        },
      ],
    });

    const text = response.text;

    res.json({
      reply: text,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: 'AI ishlamadi',
    });
  }
});

app.listen(process.env.PORT, () => {
  console.log('Server ishlayapti');
});
