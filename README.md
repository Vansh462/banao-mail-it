# Serverless Email Sender

A serverless application built with the Serverless Framework on AWS Lambda that sends emails using the Brevo (Sendinblue) API.

## Prerequisites

- Node.js (version 20.x or later)
- Serverless Framework CLI
- Brevo account with API key

## Installation

1. Clone the repository and navigate to the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

1. Create a `.env` file in the `mail-it` directory with the following variables:
   ```
   BREVO_API_KEY=your_brevo_api_key_here
   SENDER_EMAIL=your_sender_email@example.com
   SENDER_NAME=Your Sender Name
   ```

2. Ensure your Brevo API key has transactional email permissions.

## Deployment

Deploy to AWS using the Serverless Framework:
```bash
cd mail-it
serverless deploy
```

For local development with `serverless-offline`:
```bash
serverless offline
```

## Usage

Send a POST request to the deployed API endpoint `/send-email` with the following JSON body:

```json
{
  "receiver_email": "recipient@example.com",
  "subject": "Your Email Subject",
  "body_text": "Your email body content here."
}
```

### Response

- **Success (200)**: `{"message": "Email sent successfully!", "messageId": "xxx"}`
- **Error (400/500)**: `{"message": "Error description"}`

## API Endpoint

After deployment, the endpoint URL will be provided by the Serverless Framework output.