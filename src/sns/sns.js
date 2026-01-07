import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";

const snsClient = new SNSClient({});

export async function sendSms(phoneNumber, message) {
  const command = new PublishCommand({
    PhoneNumber: phoneNumber, // E.164 format: +14155552671
    Message: message,
  });

  return snsClient.send(command);

  // mock response for local testing
  // return {
  //   MessageId: "2c1f7a1a-8b5e-5e4a-b7a4-9c8c3c7e0b12",
  //   $metadata: {
  //     httpStatusCode: 200,
  //     requestId: "f6c5e4d3-1234-5678-90ab-abcdef123456",
  //     attempts: 1,
  //     totalRetryDelay: 0,
  //   },
  // };
}
