import nodemailer from 'nodemailer';

const transport = nodemailer.createTransport({
  host: 'mail.fayda.et',
  port: 995,
  secure: false,
  auth: {
    user: 'id@fayda.et',
    pass: '1qazXSW@123'
  }
});

function sendEmail(from, to, subject, message) {
  const email = {
    from: from,
    to: to,
    subject: subject,
    text: message
  };

  transport.sendMail(email, function(error, info) {
    if (error) {
      console.log(error);
    } else {
      console.log('Email sent: ' + info.response);
    }
  });
}

export default sendEmail;