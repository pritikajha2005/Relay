const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendWelcomeEmail = async (email, fullName) => {
    try{
        const { data , error } = await resend.emails.send({
            from: "Relay <onboarding@resend.dev>",
            to: email,
            subject: "Welcome to Relay!",
            html:  `
              <div style="
                margin: 0;
                padding: 40px 20px;
                background-color: #f4f4f5;
                font-family: Arial, Helvetica, sans-serif;
              ">
               <div style="
                  max-width: 560px;
                  margin: 0 auto;
                  background-color: #ffffff;
                  border-radius: 12px;
                  padding: 40px;
                ">

                 <div style="
                   text-align: center;
                   margin-bottom: 30px;
                
                 ">
                  <h1 style="
                    margin: 0;
                    font-size: 32px;
                    color: #18181b;
                ">
                   Relay
                </h1>

                <p style="
                   margin: 8px 0 0;
                   color: #71717a;
                   font-size: 14px;
                ">
                   Connect. Chat. Relay.
                </p>
            </div>

            <h2 style="
              margin: 0 0 16px;
              color: #18181b;
              font-size: 24px;
            ">
              Welcome, ${fullName}! 👋
            </h2>

            <p style="
              margin: 0 0 20px;
              color: #52525b;
              font-size: 16px;
              line-height: 1.6;
            ">
              Thanks for joining Relay. Your account has been
              successfully created and you're ready to start chatting.
            </p>

            <div style="
              background-color: #f4f4f5;
              border-radius: 8px;
              padding: 20px;
              margin: 25px 0;
            ">
              <p style="
                margin: 0 0 10px;
                color: #18181b;
                font-weight: bold;
              ">
                What you can do with Relay
              </p>

              <p style="
                margin: 8px 0;
                color: #52525b;
                font-size: 14px;
              ">
                💬 Send messages in real time
              </p>

              <p style="
                margin: 8px 0;
                color: #52525b;
                font-size: 14px;
              ">
                🟢 See who's online
              </p>

              <p style="
                margin: 8px 0;
                color: #52525b;
                font-size: 14px;
              ">
                🖼️ Share images with your friends
              </p>
            </div>

            <p style="
              margin: 0;
              color: #52525b;
              font-size: 16px;
              line-height: 1.6;
            ">
              We're excited to have you on Relay.
              Happy chatting! 🚀
            </p>

            <p style="
              margin: 30px 0 0;
              color: #71717a;
              font-size: 14px;
            ">
              — The Relay Team
            </p>

          </div>

          <p style="
            margin: 20px 0 0;
            text-align: center;
            color: #a1a1aa;
            font-size: 12px;
          ">
            © 2026 Relay. All rights reserved.
          </p>
        </div>
      `,
        });

        if (error) {
            console.error("Resend error:", error);
            return;
        }

        console.log("Welcome email sent:", data.id);

    }catch(error){
        console.error("Error sending welcome email:", error);
    }
};

module.exports = sendWelcomeEmail;