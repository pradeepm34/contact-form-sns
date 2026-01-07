// Service
//  → validates individual fields
//  → calls SNS
//  → return message/error back to handler

import { sendSms } from "../sns/sns.js";

async function registerService(payload) {
  // validate payload
  const { firstName, lastName, age, sex, phoneNumber } = payload;
  // Currently not validating individual fields
  // In PROD APP, validate each field with min,max,length, validity.for now skip
  if (firstName && lastName && age && sex && phoneNumber) {
    // SNS
    // Notify user with the phone number
    const err = {
      statusCode: 400,
      message: "Missing required fields",
    };
    throw err;
  }

  const message = `Hi ${firstName}, your registration was successful.`;

  await sendSms(phoneNumber, message);

  return {
    message: "SMS sent successfully",
  };
}

export default registerService;
