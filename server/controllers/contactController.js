const sendEmail = require('../utils/sendEmail')

exports.sendContactEmail = async (req, res, next) => {
  try {
    const { name, email, message } = req.body
    await sendEmail({
      to:      process.env.EMAIL_TO,
      subject: `Portfolio Contact from ${name}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    })
    res.json({ message: 'Email sent successfully' })
  } catch (err) { next(err) }
}
