// 1. تشغيل الـ dotenv أول حاجة عشان يقرا ملف الـ .env
import dotenv from "dotenv";
dotenv.config();

// 2. عمل import للـ Express وللفانكشن بتاعة الداتا بيز اللي عملناها
import express from "express";
import connectDB from "./DB/connection.js";
import cors from "cors";
const app = express();

// Middleware عشان السيرفر يفهم الـ JSON اللي هيبعتها الـ Postman بعدين
app.use(express.json());
app.use(cors());
// 3. تشغيل اتصال الداتا بيز
connectDB();

// حتة تيست صغيرة عشان نتأكد إن السيرفر شغال لما نفتح المتصفح
app.get("/", (req, res) => {
  return res.status(200).json({ message: "Welcome to Saraha App API! " });
});

// 4. تشغيل السيرفر ليسمع للطلبات (Listen)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running smoothly on port ${PORT}! `);
});
