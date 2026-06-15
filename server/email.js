const express = require('express');
const router = express.Router();
const sgMail = require('@sendgrid/mail');

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

router.post('/send', async (req, res) => {
  if (!process.env.SENDGRID_API_KEY) {
    return res.status(503).json({ error: 'SendGrid non configurato: aggiungi SENDGRID_API_KEY' });
  }

  const { to, subject, html } = req.body;
  const msg = {
    to,
    from: process.env.EMAIL_FROM || 'noreply@fitnessstudio.com',
    subject,
    html,
  };

  try {
    await sgMail.send(msg);
    res.json({ success: true, message: 'Email inviata con successo' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Errore durante l\'invio dell\'email' });
  }
});

module.exports = router;