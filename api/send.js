const nodemailer = require('nodemailer');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Only POST method allowed' });
  }

  const { senderName, gmailId, appPassword, to, subject, message } = req.body;

  if (!gmailId || !appPassword || !to || !subject || !message) {
    return res.status(400).json({ error: 'Sabhi fields bharna zaroori hai' });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailId,
        pass: appPassword.replace(/\s+/g, ''),
      },
    });

    const fromAddress = senderName ? `"${senderName}" <${gmailId}>` : gmailId;

    const info = await transporter.sendMail({
      from: fromAddress,
      replyTo: gmailId,
      to: to,
      subject: subject,
      text: message,
    });

    return res.status(200).json({ success: true, messageId: info.messageId });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}
