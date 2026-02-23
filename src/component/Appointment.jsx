import React, { useState } from "react";
import "./Appointment.css";

function Appointment() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: ""
  });

  const [errors, setErrors] = useState({});
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "This field is required";
    if (!form.email.trim()) newErrors.email = "This field is required";
    if (!form.phone.trim()) newErrors.phone = "This field is required";
    if (!form.service) newErrors.service = "Please select a service";
    if (!form.date) newErrors.date = "Please select a date";
    if (!form.time) newErrors.time = "Please select a time";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setShowPopup(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        service: "",
        date: "",
        time: "",
        notes: ""
      });
    }
  };

  return (
    <div className="main">
      <h1 className="title">Book Your Appointment</h1>

      <div className="card">
        <form className="form" onSubmit={handleSubmit}>

          {/* Full Name */}
          <div className="field">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>

          {/* Email + Phone */}
          <div className="row">
            <div className="field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={errors.email ? "input-error" : ""}
              />
              {errors.email && <p className="error">{errors.email}</p>}
            </div>

            <div className="field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className={errors.phone ? "input-error" : ""}
              />
              {errors.phone && <p className="error">{errors.phone}</p>}
            </div>
          </div>

          {/* Service */}
          <div className="field">
            <label>Select Service</label>
            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              className={errors.service ? "input-error" : ""}
            >
              <option value="">Choose a service...</option>
              <option>Haircut</option>
              <option>Facial</option>
              <option>Makeup</option>
            </select>
            {errors.service && <p className="error">{errors.service}</p>}
          </div>

          {/* Date + Time */}
          <div className="row">
            <div className="field">
              <label>Preferred Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className={errors.date ? "input-error" : ""}
              />
              {errors.date && <p className="error">{errors.date}</p>}
            </div>

            <div className="field">
              <label>Preferred Time Slot</label>
              <select
                name="time"
                value={form.time}
                onChange={handleChange}
                className={errors.time ? "input-error" : ""}
              >
                <option value="">Select a time...</option>
                <option>10:00 AM</option>
                <option>12:00 PM</option>
                <option>03:00 PM</option>
              </select>
              {errors.time && <p className="error">{errors.time}</p>}
            </div>
          </div>

          {/* Notes */}
          <div className="field">
            <label>Additional Notes (Optional)</label>
            <textarea
              rows="3"
              name="notes"
              value={form.notes}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit" className="btn">
            REQUEST APPOINTMENT
          </button>

        </form>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <h2>✅ Appointment Requested!</h2>
            <p>We will contact you shortly.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Appointment;
