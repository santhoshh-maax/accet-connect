import React, { useState, useRef, useEffect } from "react"; // ✅ added useEffect
import "./StudentForm.css";
import logo from "./assets/logos.png";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const StudentForm = () => {
  const [formData, setFormData] = useState({
    rollNumber: "",
    name: "",
    email: "",
    phone: "",
    department: "",
    year: "",
    skills: "",
    interest: "",
    careerPath: "",
    lookingFor: "",
  });

  const refs = {
    rollNumber: useRef(),
    name: useRef(),
    email: useRef(),
    phone: useRef(),
    department: useRef(),
    year: useRef(),
    skills: useRef(),
    interest: useRef(),
    careerPath: useRef(),
    lookingFor: useRef(),
    submit: useRef(),
  };

  // ✅ Focus first field on page load
  useEffect(() => {
    refs.rollNumber.current?.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone" && !/^\d*$/.test(value)) return;
    if (name === "name" && !/^[a-zA-Z. ]*$/.test(value)) return;
    if (name === "department" && !/^[a-zA-Z ]*$/.test(value)) return;

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let formErrors = {};

    Object.keys(formData).forEach((key) => {
      if (!formData[key]) {
        formErrors[key] = `Please enter your ${key.replace(/([A-Z])/g, " $1")}`;
      }
    });

    if (formData.phone && formData.phone.length !== 10) {
      formErrors.phone = "Phone number must be exactly 10 digits";
    }

    if (formData.name && !/^[a-zA-Z. ]+$/.test(formData.name)) {
      formErrors.name = "Name can only contain letters and dot (.) for initials";
    }

    if (formData.department && !/^[a-zA-Z ]+$/.test(formData.department)) {
      formErrors.department = "Department can only contain letters";
    }

    if (formData.email && !/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(formData.email)) {
      formErrors.email = "Email must be in the format something@gmail.com";
    }

    if (Object.keys(formErrors).length > 0) {
      Object.values(formErrors).forEach((err) => {
        toast.error(err, { position: "top-right", autoClose: 3000 });
      });

      const firstErrorField = Object.keys(formErrors)[0];
      refs[firstErrorField]?.current?.focus();
      return;
    }

    toast.success("🎉 Student Registered Successfully!", {
      position: "top-right",
      autoClose: 3000,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });

    console.log("Student Data:", formData);

    // Clear form
    setFormData({
      rollNumber: "",
      name: "",
      email: "",
      phone: "",
      department: "",
      year: "",
      skills: "",
      interest: "",
      careerPath: "",
      lookingFor: "",
    });

    // ✅ Focus first field again after clearing
    refs.rollNumber.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();

      const errorFields = Object.keys(formData).filter((key) => {
        if (!formData[key]) return true;
        if (key === "phone" && formData[key].length !== 10) return true;
        return false;
      });

      if (errorFields.length > 0) {
        refs[errorFields[0]].current.focus();
      } else {
        refs.submit.current.focus();
      }
    }
  };

  return (
    <>
      <div className="logo-container">
        <img src={logo} alt="Logo" className="logo" />
      </div>
      <div className="form-divider"></div>


      <form onSubmit={handleSubmit} autoComplete="off">
        {Object.keys(formData).map((field) => (
          <div key={field}>
            <label>
              {field.replace(/([A-Z])/g, " $1").replace(/^./, (str) =>
                str.toUpperCase()
              )}
              :
            </label>
            {["skills", "interest", "careerPath", "lookingFor"].includes(field) ? (
              <textarea
                name={field}
                className="black-text"
                value={formData[field]}
                onChange={handleChange}
                onKeyDown={(e) => handleKeyDown(e, field)}
                ref={refs[field]}
                autoComplete="off"
              />
            ) : (
              <input
                type={field === "email" ? "email" : "text"}
                name={field}
                className="black-text"
                value={formData[field]}
                onChange={handleChange}
                onKeyDown={(e) => handleKeyDown(e, field)}
                ref={refs[field]}
                autoComplete="off"
              />
            )}
          </div>
        ))}

        <button type="submit" ref={refs.submit}>
          Register
        </button>
      </form>

      <ToastContainer />
    </>
  );
};

export default StudentForm;
