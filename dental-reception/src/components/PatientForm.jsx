import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaLock, FaIdCard } from 'react-icons/fa'; 

const PatientForm = ({ onSubmit }) => {
  const [patient, setPatient] = useState({
    fullName: '',
    email: '',
    password: '',
    age: '',
    insurance: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPatient(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(patient);
    setPatient({
      fullName: '',
      email: '',
      password: '', 
      age: '',
      insurance: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="new-patient-form">
      <h2>Register New Patient</h2>
      <div className="form-group">
        <label><FaUser /> Full Name</label>
        <input
          type="text"
          name="fullName"
          value={patient.fullName}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label><FaEnvelope /> Email</label>
        <input
          type="email"
          name="email"
          value={patient.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label><FaLock /> Password</label> {}
        <input
          type="password" 
          name="password" 
          value={patient.password} 
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label><FaUser /> Age</label>
        <input
          type="number"
          name="age"
          min="0"
          max="120"
          value={patient.age}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label><FaIdCard /> Insurance Provider</label>
        <select
          name="insurance"
          value={patient.insurance}
          onChange={handleChange}
          required
        >
          <option value="">Select insurance</option>
          <option value="Delta Dental">Delta Dental</option>
          <option value="BlueCross">BlueCross</option>
          <option value="Aetna">Aetna</option>
        </select>
      </div>
      <button type="submit">Create Patient Record</button>
    </form>
  );
};

export default PatientForm;