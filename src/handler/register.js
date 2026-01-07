// Handler
//  → validates input
//  → calls service
//  → builds HTTP response
import registerService from "../service/registerService.js";

async function handler(event) {
  const { body } = event;

  try {
    if (!body) {
      // pass body to call service
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Payload is missing" }),
      };
    }
    // user registered
    const result = await registerService(body);
    // if notifyUser is true or success
    // we are skipping storing user data in DDB.
    return {
      statusCode: 200,
      body: JSON.stringify(result),
    };
  } catch (error) {
    return {
      statusCode: error.statusCode | 500,
      body: JSON.stringify({
        message: error.message || "Internal server error",
      }),
    };
  }
}

export default handler;
