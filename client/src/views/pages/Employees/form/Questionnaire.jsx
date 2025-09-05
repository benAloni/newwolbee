import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import { updateEmployeeByEmailAndPassword } from "../../../../services/api/employees.js";
import { fetchTeams } from "../../../../services/api/teams.js";
import { useQuery } from "@tanstack/react-query";
import ReactDatePicker from "react-datepicker";
import Select from "react-select";
import "react-datepicker/dist/react-datepicker.css";
import "./Questionnaire.css";

const questions = [
  "Full Name:",
  "Employee ID:",
  "gender:",
  "Date of Birth (DD/MM/YYYY):",
  "Religion:",
  "Address:",
  "Marital Status:",
  "Number of Children:",
  "phone:",
  "Role/Position:",
  "Team/Department:",
  "Start Date at the Company (DD/MM/YYYY):",
  "Favorite Singers or Music Artists:",
  "Favorite Food & Drinks:",
  "Favorite Restaurants:",
  "Hobbies & Interests:",
  "Interesting Facts About the Employee:",
  "What Kind of Support Do You Expect From Your Manager?",
  "How Do You Prefer to Receive Recognition for Your Work?",
  "How Do You Prefer to Unwind During Work?",
  "What Motivates You the Most at Work?",
  "Any Special Requests or Preferences:",
  "Is There Anything Else You Would Like to Share?"
];

const dateFieldsIndices = [3, 11];

const genderOptions = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Other", label: "Other" },
];

const religionOptions = [
  { value: "Jewish", label: "Jewish" },
  { value: "Christian", label: "Christian" },
  { value: "Druze", label: "Druze" },
  { value: "Muslim", label: "Muslim" },
  { value: "Hindu", label: "Hindu" },
  { value: "Buddhist", label: "Buddhist" },
  { value: "Atheist", label: "Atheist" },
  { value: "Other", label: "Other" },
];

export const Questionnaire = () => {
  const navigate = useNavigate();

  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [answers, setAnswers] = useState(
    questions.map((_, index) => (dateFieldsIndices.includes(index) ? null : ""))
  );

  const [selectedTeam, setSelectedTeam] = useState(null);
  const [selectedGender, setSelectedGender] = useState(null);
  const [selectedReligion, setSelectedReligion] = useState(null);
  const [fieldErrors, setFieldErrors] = useState([]);

  const { data: teams } = useQuery({
    queryKey: ["teams"],
    queryFn: fetchTeams,
  });

  const handleInputChange = (index, value) => {
    const updatedAnswers = [...answers];
    updatedAnswers[index] = value;
    setAnswers(updatedAnswers);
    setFieldErrors((prev) => prev.filter((i) => i !== index));
  };

  const handleLoginChange = (field, value) => {
    setLoginInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSignOut = () => {
    navigate("/");
  };

  const formatDate = (date) => {
    if (!date) return null;
    return date.toISOString().split("T")[0];
  };

  const handleSubmit = async () => {
    try {
      const { email, password, newPassword, confirmPassword } = loginInfo;

      if (!email || !password) {
        alert("Please enter your email and current password.");
        return;
      }

      if (newPassword && newPassword !== confirmPassword) {
        alert("New passwords do not match.");
        return;
      }

      const errors = [];
      for (let i = 0; i < answers.length; i++) {
        if (!answers[i]) errors.push(i);
      }

      if (!selectedGender) errors.push(2);
      if (!selectedReligion) errors.push(4);
      if (!selectedTeam) errors.push(10);

      if (errors.length > 0) {
        setFieldErrors(errors);
        return;
      }

      const employeeData = {
        email,
        password,
        newPassword,
        fullName: answers[0],
        employeeId: answers[1],
        gender: selectedGender?.value || "",
        dateOfBirth: formatDate(answers[3]),
        religion: selectedReligion?.value || "",
        address: answers[5],
        maritalStatus: answers[6],
        numberOfChildren: answers[7],
        phone: answers[8],
        role: answers[9],
        team: selectedTeam?.value || "",
        startDay: formatDate(answers[11]),
        favoriteSingers: answers[12]?.split(",").map(s => s.trim()) || [],
        favoriteFoods: answers[13]?.split(",").map(f => f.trim()) || [],
        favoriteRestaurants: answers[14]?.split(",").map(r => r.trim()) || [],
        hobbies: answers[15]?.split(",").map(h => h.trim()) || [],
        interestingFact: answers[16],
        managerSupport: answers[17],
        recognitionPref: answers[18],
        relaxPref: answers[19],
        motivation: answers[20],
        specialRequests: answers[21],
        extraNotes: answers[22],
      };

      await updateEmployeeByEmailAndPassword(employeeData);

      alert("Thank you! Your info has been submitted.");
      navigate("/dashboard");
    } catch (error) {
      console.error("Error submitting questionnaire:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="page1">
      <div className="page2">
        <h1 className="title">Employee Questionnaire</h1>
        <div className="content-page">
          {questions.map((question, index) => (
            <div
              key={index}
              className={`question-card ${fieldErrors.includes(index) ? "error" : ""}`}
            >
              <p className="question-text">{question}</p>

              {dateFieldsIndices.includes(index) ? (
                <ReactDatePicker
                  selected={answers[index]}
                  onChange={(date) => handleInputChange(index, date)}
                  dateFormat="dd/MM/yyyy"
                  placeholderText="Select Date"
                  minDate={new Date(1900, 0, 1)}
                  showMonthDropdown
                  showYearDropdown
                  dropdownMode="select"
                  className={`input-field ${fieldErrors.includes(index) ? "input-error" : ""}`}
                />
              ) : index === 10 ? (
                <Select
                  options={teams?.map((team) => ({
                    value: team.name,
                    label: team.name,
                  }))}
                  value={selectedTeam}
                  onChange={(selected) => {
                    setSelectedTeam(selected);
                    handleInputChange(index, selected?.value || "");
                  }}
                  isClearable
                  placeholder="Select a team"
                  classNamePrefix={fieldErrors.includes(index) ? "select-error" : "select"}
                />
              ) : index === 2 ? (
                <Select
                  options={genderOptions}
                  value={selectedGender}
                  onChange={(selected) => {
                    setSelectedGender(selected);
                    handleInputChange(index, selected?.value || "");
                  }}
                  isClearable
                  placeholder="Select gender"
                  classNamePrefix={fieldErrors.includes(index) ? "select-error" : "select"}
                />
              ) : index === 4 ? (
                <Select
                  options={religionOptions}
                  value={selectedReligion}
                  onChange={(selected) => {
                    setSelectedReligion(selected);
                    handleInputChange(index, selected?.value || "");
                  }}
                  isClearable
                  placeholder="Select religion"
                  classNamePrefix={fieldErrors.includes(index) ? "select-error" : "select"}
                />
              ) : index < 3 ? (
                <input
                  type="text"
                  value={answers[index]}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  className={`input-field ${fieldErrors.includes(index) ? "input-error" : ""}`}
                  placeholder="Your answer..."
                />
              ) : (
                <textarea
                  value={answers[index]}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  className={`textarea-field ${fieldErrors.includes(index) ? "input-error" : ""}`}
                  placeholder="Your answer..."
                  rows={3}
                />
              )}
            </div>
          ))}

          <h3>Authentication</h3>
          <input
            type="email"
            placeholder="Enter your email"
            value={loginInfo.email}
            onChange={(e) => handleLoginChange("email", e.target.value)}
            className="input-field"
          />
          <input
            type="password"
            placeholder="Current password"
            value={loginInfo.password}
            onChange={(e) => handleLoginChange("password", e.target.value)}
            className="input-field"
          />
          <input
            type="password"
            placeholder="New password (optional)"
            value={loginInfo.newPassword}
            onChange={(e) => handleLoginChange("newPassword", e.target.value)}
            className="input-field"
          />
          <input
            type="password"
            placeholder="Confirm new password"
            value={loginInfo.confirmPassword}
            onChange={(e) => handleLoginChange("confirmPassword", e.target.value)}
            className="input-field"
          />

          <div className="submit-container">
            <button className="submit-button" onClick={handleSubmit}>
              Submit Answers
            </button>
          </div>
        </div>
      </div>

      <button className="signout-button" onClick={handleSignOut}>
        <FiLogOut className="signout-icon" />
        Sign Out
      </button>
    </div>
  );
};

export default Questionnaire;