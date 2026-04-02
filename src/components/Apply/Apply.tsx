import React, { useState } from "react";
import { Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import img1 from "../../assets/images/carrer_img-768x768.webp";

const Apply = () => {
  const [formData, setFormData] = useState<any>({
    name: "",
    email: "",
    phone: "",
    domain: "",
    totalExperience: "",
    relevantExperience: "",
    lastWorkingDay: "",
    message: "",
    file: null,
  });

  // Handle input change
  const handleChange = (e: any) => {
    const { name, value, files } = e.target;

    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Handle form submit
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const formPayload: any = new FormData();

      Object.keys(formData).forEach((key: any) => {
        formPayload.append(key, formData[key]);
      });

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          body: formPayload,
        }
      );

      const data = await response.json();
      console.log("Success:", data);

      alert("Application submitted successfully!");

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        domain: "",
        totalExperience: "",
        relevantExperience: "",
        lastWorkingDay: "",
        message: "",
        file: null,
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div>
      <section className="contact-hero">
        <Container>
          <h1>Apply</h1>
          <p>
            <NavLink to="/">Home</NavLink> <span>»</span> Apply
          </p>
        </Container>
      </section>

      <div className="container">
        <div className="row">
          <div className="col-md-4 mt-5 mb-4 text-center">
            <h5 className="mt-5">Careers</h5>
            <p>Join Our Team and Shape the Future of Technology</p>
            <img src={img1} className="w-100 h-50 rounded" alt="career" />
          </div>

          <div className="col-md-8">
            <div className="apply-form-card mt-5 mb-4">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control custom-input"
                      placeholder="Enter Your Name"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control custom-input"
                      placeholder="Email Address"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-control custom-input"
                      placeholder="Phone Number"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <select
                      name="domain"
                      value={formData.domain}
                      onChange={handleChange}
                      className="form-control custom-input"
                    >
                      <option value="">Domain</option>
                      <option>Physical Design</option>
                      <option>Design Verification</option>
                      <option>DFT (Design for Test)</option>
                      <option>STA / Synthesis</option>
                      <option>Analog Layout</option>
                      <option>PDN / IR Drop / EM Analysis</option>
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <select
                      name="totalExperience"
                      value={formData.totalExperience}
                      onChange={handleChange}
                      className="form-control custom-input"
                    >
                      <option value="">Total Years of Experience</option>
                      <option>0–1</option>
                      <option>1–3</option>
                      <option>3–5</option>
                      <option>5+</option>
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <select
                      name="relevantExperience"
                      value={formData.relevantExperience}
                      onChange={handleChange}
                      className="form-control custom-input"
                    >
                      <option value="">Relevant Experience</option>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <input
                      type="date"
                      name="lastWorkingDay"
                      value={formData.lastWorkingDay}
                      onChange={handleChange}
                      className="form-control custom-input"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <input
                      type="file"
                      name="file"
                      onChange={handleChange}
                      className="form-control custom-input"
                    />
                  </div>

                  <div className="col-md-12 mb-3">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="form-control custom-input"
                      placeholder="Your Message"
                    ></textarea>
                  </div>

                  <div className="col-md-12 text-end">
                    <button type="submit" className="btn apply-btn">
                      SEND MESSAGE →
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Apply;
