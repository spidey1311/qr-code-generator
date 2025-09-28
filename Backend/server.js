import express from "express";
import cors from "cors";
import qr from "qr-image";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate", (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });

  const qrSvg = qr.image(url, { type: "png" });
  res.type("png");
  qrSvg.pipe(res);
});

app.listen(5000, () => console.log("✅ Backend running on port 5000"));