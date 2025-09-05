import { client } from "../axiosClient/axiosClientApi";

export const fetchEmployees = async () => {
  try {
    const response = await client.get("/employees");
    if (response.status === 200) {
      const result = response.data;                  
      return result;
    }
  } catch (error) {
    console.log("Error fetching employees :", error);
  }
};

export const fetchEmployee = async (employeeId) => {
  try {
    const response = await client.get(`/employee/${employeeId}`);
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    console.log("Error fetching employee:", error);
  }
};

export const fetchEmployeeFamilyMembers = async (employeeId) => {
  try {
    const response = await client.get(`/employee/${employeeId}/family-members`);
    if (response.status === 200) {
      const result = response.data;      
      return result;
    }
  } catch (error) {
    console.log("Error fetching employee's family members :", error);
  }
};

export const fetchEmployeeEmergencyContacts = async (employeeId) => {
  try {
    const response = await client.get(`/employee/${employeeId}/emergency-contacts`);
    if (response.status === 200) {
      const result = response.data;      
      return result;
    }
  } catch (error) {
    console.log("Error fetching employee's emergency contacts :", error);
  }
};

export const addEmployee = async ({ employeeData }) => {    
  try {
    const response = await client.post("/employee", {
      employeeData,
    });
    if (response.status === 200) {
      return response;
    }
    if (response.status === 422) {
      throw new Error(
        `Employee with ID number: ${employeeData.employeeId} ,already exists`
      );
    }
  } catch (error) {
    console.log("Error saving employee", error);
    throw error;
  }
};
export const deleteEmployee = async (id) => {
  try {
    const response = await client.delete("/employee", {
      data: { id },
    });
    if (response.status === 200) {
      return response;
    }
  } catch (error) {
    console.log("Error deleting employee", error);
  }
};
export const updateEmployeeVacation = async ({
  employeeId,
  purposeOfTrip,
  destination,
  startDate,
  endDate,
}) => {
  
  const selectedStartDate = new Date(startDate)
  selectedStartDate.setDate(selectedStartDate.getDate() + 1)
  const selectedEndDate = new Date(endDate)
  selectedEndDate.setDate(selectedEndDate.getDate() + 1)
  try {
    const response = await client.post("/employee/create-vacation", {
      employeeId,
      purposeOfTrip,
      destination,
      startDate: selectedStartDate,
      endDate:selectedEndDate,
    });
    if (response.status === 200) {
      // const result = response.data;
      return response;
    }
  } catch (error) {
    console.log("Error updating employee's vacation:", error);
  }
};
export const updateEmployeeSickLeave = async ({
  employeeId,
  startDate,
  endDate,
}) => {
  
  const selectedStartDate = new Date(startDate)
  selectedStartDate.setDate(selectedStartDate.getDate() + 1)
  const selectedEndDate = new Date(endDate)
  selectedEndDate.setDate(selectedEndDate.getDate() + 1)
  try {
    const response = await client.post("/employee/create-sick-leave", {
      employeeId,
      startDate: selectedStartDate,
      endDate:selectedEndDate,
    });
    if (response.status === 200) {
      return response;
    }
  } catch (error) {
    console.log("Error updating employee's sick leave:", error);
  }
};
export const addFamilyMember = async ({
  id,
  name,
  relationship,
  gender,
  dateOfBirth,
  phone,
}) => {

  try {
    const response = await client.post("/addFamilyMember", {
      id,
      name,
      relationship,
      gender,
      dateOfBirth,
      phone,
    });
    if (response.status === 200) {
      return response;
    }
  } catch (error) {
    console.log("Error updating employee's vacation:", error);
  }
};

export const addSonEvents = async ({ employeeId, childName, eventType, startDate, endDate }) => {
  try {
    // Prepare the data for the child event
    const selectedStartDate = new Date(startDate);
    selectedStartDate.setDate(selectedStartDate.getDate() + 1);  // Adjust date if needed

    const selectedEndDate = new Date(endDate);
    selectedEndDate.setDate(selectedEndDate.getDate() + 1);  // Adjust date if needed

    const response = await client.post("/addSonEvent", {
      employeeId,
      childName,
      eventType,
      startDate: selectedStartDate,
      endDate: selectedEndDate,
    });

    if (response.status === 200) {
      return response;
    }
  } catch (error) {
    console.log("Error adding son's event:", error);
  }
};


export const updateEmployeeEventMarriageEvent = async (engagementData) => {
  const eventDate = new Date(engagementData.eventDate);
  eventDate.setDate(eventDate.getDate() + 1); 
  
  try {
    const response = await client.post("/employee/create-marriage-event", {
      employeeId: engagementData.employeeId,
      eventType: engagementData.eventType,
      eventDate,
      spouseFullName: engagementData.spouseFullName,
      spouseGender: engagementData.spouseGender,
    });

    if (response.status === 200) {
      return response;
    }
  } catch (error) {
    console.error(`Error updating employee's ${engagementData.eventType}: event`, error);
  }
};



export const updateEmployeeByEmailAndPassword = async (employeeData) => {
  try {
    const response = await client.put("/employees/update-by-email-and-password", employeeData);    
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    console.error("Error updating employee by email and password:", error);
    throw error;
  }
};

export const loginEmployeeByEmailAndPassword = async (user, password) => {
  const token = await user.getIdToken();

  const res = await client.post("/employees/login", {
    email: user.email,
    password,
  }, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};
