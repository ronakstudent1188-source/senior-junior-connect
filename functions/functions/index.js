const functions = require("firebase-functions");
const admin = require("firebase-admin");
const sgMail = require("@sendgrid/mail");
const { defineSecret } = require("firebase-functions/params");

admin.initializeApp();

// Define SendGrid API key as a secret
const SENDGRID_API_KEY = defineSecret("SENDGRID_API_KEY");

exports.sendOtpEmail = functions
  .https.onCall({ secrets: [SENDGRID_API_KEY] }, async (data, context) => {
    sgMail.setApiKey(SENDGRID_API_KEY.value());

    const msg = {
      to: data.email,
      from: "ronakmathur04@gmail.com", // must match your verified sender
      subject: "Your OTP Code",
      text: `Your OTP is ${data.otp}. It expires in 5 minutes.`,
    };

    try {
      await sgMail.send(msg);
      return { success: true };
    } catch (error) {
      console.error("Error sending OTP email:", error);
      throw new functions.https.HttpsError("internal", "Failed to send OTP email");
    }
  });
