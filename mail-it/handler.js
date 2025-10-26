require('dotenv').config({ path: './.env' });
const SibApiV3Sdk = require('@getbrevo/brevo');

module.exports.sendEmail = async (event) => {
  try {
    // 1. Parse request body
    let requestBody;
    try {
      if (event.isBase64Encoded) {
        requestBody = JSON.parse(Buffer.from(event.body, 'base64').toString('utf-8'));
      } else {
        requestBody = typeof event.body === 'string' ? JSON.parse(event.body) : event.body;
      }
    } catch (e) {
      // Return a specific 400 for JSON parsing errors
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Invalid JSON in request body. Please ensure you are sending a valid JSON object.' }),
      };
    }

    // 2. Validate parameters
    if (!requestBody) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Request body is missing or empty.' }),
      };
    }

    const { receiver_email, subject, body_text } = requestBody;

    if (!receiver_email || !subject || !body_text) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Missing required parameters: receiver_email, subject, and body_text are all required.' }),
      };
    }

    // 3. Send email using Brevo API
    let apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
    let apiKey = apiInstance.authentications['apiKey'];
    apiKey.apiKey = process.env.BREVO_API_KEY;

    let sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();

    sendSmtpEmail.subject = subject;
    sendSmtpEmail.textContent = body_text;
    sendSmtpEmail.sender = { name: process.env.SENDER_NAME, email: process.env.SENDER_EMAIL };
    sendSmtpEmail.to = [{ email: receiver_email }];

    const data = await apiInstance.sendTransacEmail(sendSmtpEmail);

    // 4. Return success response
    return {
      statusCode: 200,
      body: JSON.stringify({
        message: 'Email sent successfully!',
        messageId: data.body.messageId,
      }),
    };

  } catch (error) {
    // Global error handler
    console.error('Error:', error);

    // Check if it's a known API error from the email service
    if (error.response) {
      return {
        statusCode: error.response.status || 500,
        body: JSON.stringify({
          message: error.response.data ? error.response.data.message : 'An error occurred with the email service.'
        }),
      };
    }

    // For all other unexpected errors, return a generic 500
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'An internal server error occurred.' }),
    };
  }
};
