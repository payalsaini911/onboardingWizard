import React, { useEffect, useState } from "react";
import {
  validateGST,
  validatePhone,
  validatePincode,
  validateEmail
} from "../utils/validators";

const DRAFT_KEY = "institution_onboarding_step1";

const businessDetails = ({ onNext }) => {
  const [formData, setFormData] = useState({
    institutionName: "",
    category: "",
    address: "",
    gst: "",
    phone: "",
    email:"",
    pincode: "",
    city: "",
    state: "",
  });

  const [errors, setErrors] = useState({});

 
  useEffect(() => {
    const savedDraft = localStorage.getItem(DRAFT_KEY);
    if (savedDraft) {
      setFormData(JSON.parse(savedDraft));
    }
  }, []);

  // Auto save draft
  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
  }, [formData]);

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Auto fetch city/state from pincode
    if (name === "pincode" && validatePincode(value)) {
      fetchPincodeDetails(value);
    }
  };

  const fetchPincodeDetails = async (pincode) => {
    try {
      const res = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      );
      const data = await res.json();

      if (data[0].Status === "Success") {
        setFormData((prev) => ({
          ...prev,
          city: data[0].PostOffice[0].District,
          state: data[0].PostOffice[0].State,
        }));
      }
    } catch (error) {
      console.error("Pincode lookup failed");
    }
  };

  const validateForm = () => {
    let tempErrors = {};

    if (!formData.institutionName)
      tempErrors.institutionName = "Institution name is required";

    if (!formData.category)
      tempErrors.category = "Category is required";

    if (!validateGST(formData.gst))
      tempErrors.gst = "Invalid GST number";

    if (!validatePhone(formData.phone))
      tempErrors.phone = "Invalid phone number";

    if (!validateEmail(formData.email))
      tempErrors.email = "Invalid email Address";

    if (!validatePincode(formData.pincode))
      tempErrors.pincode = "Invalid pincode";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      localStorage.removeItem(DRAFT_KEY); // clear draft after success
      onNext(formData);
    }
  };

  return (
    <div className="step-form">
      <h2>Institution Business Details</h2>

      <input
        name="institutionName"
        placeholder="Institution Name"
        value={formData.institutionName}
        onChange={handleChange}
      />
      <span>{errors.institutionName}</span>

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
      >
        <option value="">Select Category</option>
        <option value="school">School</option>
        <option value="college">College</option>
        <option value="coaching">Coaching</option>
      </select>
      <span>{errors.category}</span>

      <textarea
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
      />

      <input
        name="gst"
        placeholder="GST Number"
        value={formData.gst}
        onChange={handleChange}
      />
      <span>{errors.gst}</span>

      <input
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
      />
      <span>{errors.phone}</span>

      <input
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
      />
      <span>{errors.email}</span>

      <input
        name="pincode"
        placeholder="Pincode"
        value={formData.pincode}
        onChange={handleChange}
      />
      <span>{errors.pincode}</span>

      <input placeholder="City" value={formData.city} disabled />
      <input placeholder="State" value={formData.state} disabled />

      <button onClick={handleNext}>Next</button>
    </div>
  );
};

export default businessDetails;
