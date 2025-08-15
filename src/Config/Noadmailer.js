import noadmailer from 'nodemailer'

export let NoadMailer=(name,message,email,id)=>{
    let Transport=noadmailer.createTransport({
        port:'465',
        host: "smtp.gmail.com",
        auth: {
      user: process.env.MAIL,
      pass: process.env.APP_PASSWORD,
    },
    secure: true,
    })
  const mailData = {
    from: process.env.MAIL,
    to: email,
    subject: `Message From ${name}`,
    text: message + " | Sent from: " + process.env.MAIL,
    html: `<div>${message}</div><p>Sent from:
    ${process.env.MAIL}</p>
    <a href='http://localhost:3000/api/addmember?email=${id}'>
    Confirm
    </a>
    `,
    
  }
  Transport.sendMail(mailData,(error,info)=>{
 if(error)
      console.log(error)
    else
      console.log(info)
  })
}
