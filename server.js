const express = require("express");
const multer = require("multer");
const nodemailer = require("nodemailer");

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    cb(null, ["image/jpeg", "image/png", "image/webp"].includes(file.mimetype));
  }
});

app.use(express.static("public"));
app.use(express.json());

app.post("/send-photo", upload.single("photo"), async (req, res) => {
  try {
    if (req.body.consent !== "yes" || req.body.confirmSend !== "yes" || !req.file) {
      return res.status(400).send("Fotografie vyžaduje souhlas a samostatné potvrzení odeslání.");
    }

    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM } = process.env;
    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
      return res.status(503).send("Odesílání zatím není nastavené. Správce musí doplnit e-mailové údaje.");
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS }
    });

    await transporter.sendMail({
      from: EMAIL_FROM || SMTP_USER,
      to: "denismaco1808@seznam.cz",
      subject: "Gipsytitanic – fotografie se souhlasem",
      text: "Uživatel výslovně souhlasil s pořízením a odesláním této fotografie.",
      attachments: [{
        filename: "gipsytitanic-foto.jpg",
        content: req.file.buffer,
        contentType: req.file.mimetype
      }]
    });

    res.send("Fotografie byla odeslána.");
  } catch (err) {
    console.error(err);
    res.status(500).send("Fotografii se nepodařilo odeslat.");
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Gipsytitanic běží na portu ${port}`));
