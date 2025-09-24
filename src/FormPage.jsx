import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const FormPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", mobile: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

//   DATA POST METHOD
  const saveUser = (e) => {
    e.preventDefault();
    fetch("https://6859448d138a18086dfdc4df.mockapi.io/form/form", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then(() => {
        navigate("/display");
      });
  };

  return (
    <div className="form-container">
      <h2>Contact Form</h2>
      <form onSubmit={saveUser}>
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="tel" name="mobile" placeholder="Phone" value={formData.mobile} onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FormPage;
