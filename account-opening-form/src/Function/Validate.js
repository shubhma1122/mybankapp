export const validate = ({ inputValues, setErrors, termsAccepted }) => {
  let tempErrors = {};
  let isValid = true;

  const nameRegex = /^[A-Za-z\s]+$/;
  const gmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!inputValues.firstName.trim()) {
    tempErrors.firstName = "First Name is required";
    isValid = false;
  } else if (!nameRegex.test(inputValues.firstName)) {
    tempErrors.firstName = "First Name can only contain letters and spaces";
    isValid = false;
  } else if (inputValues.firstName.length > 50) {
    tempErrors.firstName = "First Name cannot exceed 50 characters";
    isValid = false;
  }

  if (inputValues.middleName && !nameRegex.test(inputValues.middleName)) {
    tempErrors.middleName = "Middle Name can only contain letters and spaces";
    isValid = false;
  } else if (inputValues.middleName.length > 50) {
    tempErrors.middleName = "Middle Name cannot exceed 50 characters";
    isValid = false;
  }

  if (!inputValues.lastName.trim()) {
    tempErrors.lastName = "Last Name is required";
    isValid = false;
  } else if (!nameRegex.test(inputValues.lastName)) {
    tempErrors.lastName = "Last Name can only contain letters and spaces";
    isValid = false;
  } else if (inputValues.lastName.length > 50) {
    tempErrors.lastName = "Last Name cannot exceed 50 characters";
    isValid = false;
  }

  const mobileNumberOnly = inputValues.mobileNo.replace(/\D/g, "");
  if (!mobileNumberOnly) {
    tempErrors.mobileNo = "Mobile Number is required";
    isValid = false;
  } else if (!/^[0-9]{10,14}$/.test(mobileNumberOnly)) {
    tempErrors.mobileNo = "Enter a valid mobile number";
    isValid = false;
  }

  if (!inputValues.email.trim()) {
    tempErrors.email = "Email is required";
    isValid = false;
  } else if (!gmailRegex.test(inputValues.email)) {
    tempErrors.email = "Email must be a valid Gmail address";
    isValid = false;
  }
  if (!inputValues.dob) {
    tempErrors.dob = "Date of Birth is required";
    isValid = false;
  } else {
    const selectedDate = new Date(inputValues.dob);
    const today = new Date();
    if (selectedDate > today) {
      tempErrors.dob = "Date of Birth cannot be in the future";
      isValid = false;
    }
  }

  if (!inputValues.fatherName.trim()) {
    tempErrors.fatherName = "Father's Name is required";
    isValid = false;
  } else if (!nameRegex.test(inputValues.fatherName)) {
    tempErrors.fatherName = "Father's Name can only contain letters and spaces";
    isValid = false;
  } else if (inputValues.fatherName.length > 50) {
    tempErrors.fatherName = "Father's Name cannot exceed 50 characters";
    isValid = false;
  }

  if (!inputValues.motherName.trim()) {
    tempErrors.motherName = "Mother's Name is required";
    isValid = false;
  } else if (!nameRegex.test(inputValues.motherName)) {
    tempErrors.motherName = "Mother's Name can only contain letters and spaces";
    isValid = false;
  } else if (inputValues.motherName.length > 50) {
    tempErrors.motherName = "Mother's Name cannot exceed 50 characters";
    isValid = false;
  }

  if (!inputValues.state) {
    tempErrors.state = "State is required";
    isValid = false;
  }

  if (!inputValues.employmentType) {
    tempErrors.employmentType = "Employment Type is required";
    isValid = false;
  }

  if (!inputValues.city.trim()) {
    tempErrors.city = "City is required";
    isValid = false;
  } else if (!nameRegex.test(inputValues.city)) {
    tempErrors.city = "City can only contain letters and spaces";
    isValid = false;
  } else if (inputValues.city.length > 50) {
    tempErrors.city = "City cannot exceed 50 characters";
    isValid = false;
  }

  if (!inputValues.pincode.trim()) {
    tempErrors.pincode = "Pincode is required";
    isValid = false;
  } else if (!/^[0-9]{6}$/.test(inputValues.pincode)) {
    tempErrors.pincode = "Pincode must be exactly 6 digits";
    isValid = false;
  }

  if (!inputValues.fullAddress.trim()) {
    tempErrors.fullAddress = "Full Address is required";
    isValid = false;
  } else if (inputValues.fullAddress.length > 200) {
    tempErrors.fullAddress = "Full Address cannot exceed 200 characters";
    isValid = false;
  }

  if (!termsAccepted) {
    tempErrors.termsAccepted = "You must accept the terms and conditions";
    isValid = false;
  }

  setErrors(tempErrors);
  return isValid;
};
