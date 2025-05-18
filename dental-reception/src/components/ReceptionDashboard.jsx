import React, { useState } from 'react';
import { 
  FaSearch, 
  FaUserPlus, 
  FaCalendarAlt, 
  FaMoneyBillWave, 
  FaPhone, 
  FaEnvelope, 
  FaUser, 
  FaDollarSign, 
  FaCreditCard, 
  FaStickyNote, 
  FaPrint, 
  FaUserMd ,
  FaCheckCircle 
} from 'react-icons/fa';
import Header from './Header';
import Appointment from './Appointmentt';
import PatientForm from './PatientForm';
import DoctorList from './DoctorListt';


const ReceptionDashboard = () => {
  const [appointments, setAppointments] = useState([
    { 
      id: 1, 
      patient: {
        fullName: 'Sarah Johnson',
        email: 'sarah.j@example.com',
        phone: '(555) 123-4567',
        age: 32
      }, 
      time: '9:00 AM', 
      dentist: 'Dr. Smith', 
      status: 'checked-in', 
      procedures: ['Cleaning', 'Checkup'] 
    },
  ]);

  const [patients, setPatients] = useState([
    {
      id: 101,
      fullName: 'Sarah Johnson',
      email: 'sarah.j@example.com',
      phone: '(555) 123-4567',
      age: 32,
      lastVisit: '2023-05-15',
      insurance: 'Delta Dental',
      balance: 0
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('appointments');
  const [alerts, setAlerts] = useState([
    { id: 1, message: 'Patient checked in: Sarah Johnson', type: 'info' }
  ]);

  const handleCheckIn = (appointmentId) => {
    setAppointments(appointments.map(appt => 
      appt.id === appointmentId ? {...appt, status: 'checked-in'} : appt
    ));
    setAlerts([...alerts, {
      id: Date.now(),
      message: `Patient checked in: ${appointments.find(a => a.id === appointmentId).patient.fullName}`,
      type: 'info'
    }]);
  };

  const handleNewPatient = (newPatient) => {
    const newId = Math.max(...patients.map(p => p.id), 0) + 1;
    setPatients([...patients, {
      id: newId,
      ...newPatient,
      lastVisit: new Date().toISOString().split('T')[0],
      balance: 0
    }]);
    setAlerts([...alerts, {
      id: Date.now(),
      message: `New patient registered: ${newPatient.fullName}`,
      type: 'success'
    }]);
  };

  const filteredPatients = patients.filter(patient =>
    patient.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm)
  );

  return (
    <div className="reception-container">
      <Header alerts={alerts} />
      
      <div className="reception-main">
        <div className="sidebar">
          <div className="search-box">
            <FaSearch />
            <input 
              type="text" 
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="quick-actions">
            <button onClick={() => setActiveTab('new-patient')}>
              <FaUserPlus /> New Patient
            </button>
            <button onClick={() => setActiveTab('appointments')}>
              <FaCalendarAlt /> Appointments
            </button>
            <button onClick={() => setActiveTab('payments')}>
              <FaMoneyBillWave /> Payments
            </button>
            <button onClick={() => setActiveTab('doctors')}>
              <FaUserMd /> Doctors
            </button>
          </div>

          <div className="patient-list">
            <h3>Recent Patients</h3>
            {filteredPatients.map(patient => (
              <div key={patient.id} className="patient-card">
                <div className="patient-name">{patient.fullName}</div>
                <div className="patient-contact">
                  <div><FaPhone /> {patient.phone}</div>
                  <div><FaEnvelope /> {patient.email}</div>
                </div>
                <div className="patient-meta">
                  <span><FaUser /> Age: {patient.age}</span>
                  <span>Balance: ${patient.balance}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="main-panel">
          <div className="alerts-container">
            {alerts.map(alert => (
              <div key={alert.id} className={`alert ${alert.type}`}>
                {alert.message}
                <button onClick={() => setAlerts(alerts.filter(a => a.id !== alert.id))}>
                  ×
                </button>
              </div>
            ))}
          </div>

          {activeTab === 'appointments' && (
            <div className="appointments-view">
              <h2>Today's Appointments</h2>
              <div className="appointment-cards">
                {appointments.map(appt => (
                  <Appointment 
                    key={appt.id} 
                    appointment={appt} 
                    onCheckIn={handleCheckIn} 
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'new-patient' && (
            <PatientForm onSubmit={handleNewPatient} />
          )}

{activeTab === 'payments' && (
  <div className="payments-view">
    <h2 className="section-title">Payment Processing</h2>
    
    <div className="payment-form-container">
      <div className="patient-search">
        <div className="form-group">
          <label htmlFor="patient-search">
            <FaSearch /> Search Patient
          </label>
          <input
            type="text"
            id="patient-search"
            placeholder="Enter patient name or ID"
          />
        </div>
        
        <div className="patient-details-card">
          <div className="patient-info">
            <h4>Sarah Johnson</h4>
            <p><FaUser /> Age: 32</p>
            <p><FaPhone /> (555) 123-4567</p>
            <p><FaEnvelope /> sarah.j@example.com</p>
          </div>
          <div className="balance-info">
            <h5>Outstanding Balance</h5>
            <p className="balance-amount">$120.00</p>
          </div>
        </div>
      </div>

      <div className="payment-details">
        <div className="form-group">
          <label htmlFor="payment-amount">
            <FaDollarSign /> Amount
          </label>
          <input
            type="number"
            id="payment-amount"
            placeholder="0.00"
            min="0"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label htmlFor="payment-method">
            <FaCreditCard /> Payment Method
          </label>
          <select id="payment-method">
            <option value="">Select method</option>
            <option value="credit">Credit Card</option>
            <option value="debit">Debit Card</option>
            <option value="cash">Cash</option>
            <option value="check">Check</option>
            <option value="insurance">Insurance</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="payment-notes">
            <FaStickyNote /> Notes
          </label>
          <textarea
            id="payment-notes"
            placeholder="Optional payment notes"
            rows="3"
          ></textarea>
        </div>

        <div className="payment-actions">
          <button className="print-receipt-btn">
            <FaPrint /> Print Receipt
          </button>
          <button className="process-payment-btn">
            <FaCheckCircle /> Process Payment
          </button>
        </div>
      </div>
    </div>
  </div>
)}
{activeTab === 'doctors' && (
            <div className="doctors-view">
              
              <DoctorList />
            </div>
          )}


      
      
      
      
        </div>
      </div>
    </div>
  );
};

export default ReceptionDashboard;