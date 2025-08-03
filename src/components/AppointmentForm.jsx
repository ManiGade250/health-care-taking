import React, { useState } from 'react';
import './appointment.css'
const AppointmentForm = ({ doctor }) => {
  const [form, setForm] = useState({ name: '', email: '', datetime: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.datetime) {
      return alert('Please fill all fields.');
    }
    setSubmitted(true);
  };

  if (submitted) {
    return <p>✅ Appointment confirmed with {doctor.name}!</p>;
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Patient Name"
        onChange={handleChange}
        className="form-input"
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        onChange={handleChange}
        className="form-input"
      />
      <input
        name="datetime"
        type="datetime-local"
        onChange={handleChange}
        className="form-input"
      />
      <button type="submit" className="form-button">
        Book
      </button>
    </form>
  );
};

export default AppointmentForm;
