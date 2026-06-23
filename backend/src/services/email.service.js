const { Resend } = require("resend");

async function sendRecoveryEmail(email, resetLink) {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) {
    throw new Error("RESEND_API_KEY e EMAIL_FROM precisam estar configurados.");
  }

  // Instancia o cliente somente na hora do envio para evitar crash no boot da API.
  const resend = new Resend(process.env.RESEND_API_KEY);

  await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Recuperacao de Senha",
    html: `
      <h1>Recuperacao de Senha</h1>
      <p>Clique no link abaixo:</p>
      <a href="${resetLink}">Redefinir Senha</a>
    `,
  });
}

module.exports = { sendRecoveryEmail };