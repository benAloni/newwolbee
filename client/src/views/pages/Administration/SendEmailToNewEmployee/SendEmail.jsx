import React, { useState } from "react";
import * as XLSX from "xlsx"; // Tools for reading Excel files
import { sendEmails } from "../../../../services/api/developed";  // Import the function for sending emails
import { auth } from "../../../../firebase/firebaseConfig"; // Your Firebase config

const SendEmail = () => {
  const [file, setFile] = useState(null);  // State to track uploaded file
  const [error, setError] = useState(null); // Error handling

  // Handle file selection
  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];

    // Check if the uploaded file is an Excel .xlsx file
    if (
      uploadedFile &&
      uploadedFile.type !==
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    ) {
      setError("The file must be of type .xlsx");
      setFile(null);
    } else {
      setError(null);
      setFile(uploadedFile);
    }
  };

  // Handle uploading the file and sending emails
  const handleFileUpload = async () => {
    if (!file) {
      setError("Please upload a file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const binaryStr = reader.result;
      const wb = XLSX.read(binaryStr, { type: "binary" });
      const sheet = wb.Sheets[wb.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });
      const emails = data[0]; // First row: emails
      const names = data[1];  // Second row: full names

      const emailData = emails.map((email, index) => ({
        email,
        name: names[index],
      }));

      try {
        const token = await auth.currentUser?.getIdToken();
        console.log("🔥 Firebase Token:", token);

        await sendEmails(emailData, token);
        alert("Emails sent successfully!");
      } catch (error) {
        console.error("Error sending emails:", error);
        alert("There was a problem sending the emails.");
      }
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div className="main-wrapper">
      <div className="page-wrapper">
        <h1>Send Emails</h1>
        <input type="file" accept=".xlsx" onChange={handleFileChange} />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button onClick={handleFileUpload}>Upload File and Send Emails</button>
      </div>
    </div>
  );
};

export default SendEmail;
