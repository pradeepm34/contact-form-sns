import handler from "./src/handler/register.js";

const mockEvent = {
  body: JSON.stringify({
    firstName: "Kim",
    lastName: "K",
    age: 32,
    sex: "Female",
    phoneNumber: "+8167852919",
  }),
};

(async () => {
  const response = await handler(mockEvent);
  console.log("response", response);
})();
