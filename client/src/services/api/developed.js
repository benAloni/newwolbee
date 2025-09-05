import { client } from "../axiosClient/axiosClientApi"; // axios instance

// Function to send emails with token
export const sendEmails = async (emailData, token) => {
  try {
    const response = await client.post(
      "/send-email",
      { emailData, token },
      {
        headers: {
          Authorization: `Bearer ${token}`, // ⬅️ Sending the token in the Authorization header
        },
      }
    );

    if (response.status === 200) {
      console.log("Emails sent successfully:", response.data);
      return response.data;
    } else {
      console.error("Failed to send emails:", response);
    }
  } catch (error) {
    console.error("Error sending emails:", error);
    throw error; // Important in case of error
  }
};
