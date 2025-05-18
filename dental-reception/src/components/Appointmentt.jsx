import React, { useState, useEffect } from 'react';
import { FaShieldAlt, FaEdit, FaTimes, FaCheck } from 'react-icons/fa';
import PropTypes from 'prop-types';

const Appointment = ({ 
  appointment, 
  onUpdateInsurance,
  onUpdatePatientInfo,
  onUpdatePayment,
  isReceptionistView = false
}) => {
  const [isEditingInsurance, setIsEditingInsurance] = useState(false);
  const [isEditingPatient, setIsEditingPatient] = useState(false);
  const [isEditingPayment, setIsEditingPayment] = useState(false);

  const [insuranceProviders, setInsuranceProviders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [insuranceForm, setInsuranceForm] = useState(appointment.patient?.insurance || {});
  const [patientForm, setPatientForm] = useState(appointment.patient || {});
  const [paymentForm, setPaymentForm] = useState({
    estimatedCost: appointment.estimatedCost || 0,
    patientResponsibility: appointment.patientResponsibility || 0,
    paymentMethod: appointment.paymentMethod || ''
  });

  
  useEffect(() => {
    const fetchDynamicData = async () => {
      try {
        setLoading(true);
        setError(null);

        if (isEditingInsurance) {
          const response = await fetch('/api/insurance-providers'); 
          if (!response.ok) {
            throw new Error('Failed to fetch insurance providers');
          }
          const data = await response.json();
          setInsuranceProviders(data);
        }

        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDynamicData();
  }, [isEditingInsurance]); 

  const handleInsuranceChange = (e) => {
    const { name, value } = e.target;
    setInsuranceForm(prev => ({ ...prev, [name]: value }));
  };

  const saveInsuranceInfo = () => {
    onUpdateInsurance(appointment.id, insuranceForm);
    setIsEditingInsurance(false);
  };

  const cancelInsuranceEdit = () => {
    setInsuranceForm(appointment.patient?.insurance || {});
    setIsEditingInsurance(false);
  };

  return (
    <div className="appt-insurance-info">
      <div className="section-header">
        <h3>
          <FaShieldAlt /> Insurance Information
          {isReceptionistView && (
            <button 
              className="edit-btn"
              onClick={() => setIsEditingInsurance(!isEditingInsurance)}
            >
              {isEditingInsurance ? <FaTimes /> : <FaEdit />}
            </button>
          )}
        </h3>
      </div>
      
      {isEditingInsurance ? (
        <div className="edit-form">
          {loading ? (
            <p>Loading insurance providers...</p>
          ) : error ? (
            <p className="error">{error}</p>
          ) : (
            <>
              <div className="form-group">
                <label>Provider:</label>
                <select 
                  name="provider" 
                  value={insuranceForm.provider || ''} 
                  onChange={handleInsuranceChange}
                >
                  <option value="">Select provider</option>
                  {insuranceProviders.map((provider, index) => (
                    <option key={index} value={provider.name}>
                      {provider.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Policy Number:</label>
                <input 
                  type="text" 
                  name="policyNumber" 
                  value={insuranceForm.policyNumber || ''} 
                  onChange={handleInsuranceChange}
                />
              </div>
              <div className="form-group">
                <label>Group Number:</label>
                <input 
                  type="text" 
                  name="groupNumber" 
                  value={insuranceForm.groupNumber || ''} 
                  onChange={handleInsuranceChange}
                />
              </div>
              <div className="form-actions">
                <button className="save-btn" onClick={saveInsuranceInfo}>
                  <FaCheck /> Save
                </button>
                <button className="cancel-btn" onClick={cancelInsuranceEdit}>
                  <FaTimes /> Cancel
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="insurance-details">
          <div><strong>Provider:</strong> {insuranceForm.provider || 'N/A'}</div>
          <div><strong>Policy #:</strong> {insuranceForm.policyNumber || 'N/A'}</div>
          <div><strong>Group #:</strong> {insuranceForm.groupNumber || 'N/A'}</div>
        </div>
      )}
    </div>
  );
};

Appointment.propTypes = {
  appointment: PropTypes.shape({
    id: PropTypes.string.isRequired,
    patient: PropTypes.shape({
      insurance: PropTypes.shape({
        provider: PropTypes.string,
        policyNumber: PropTypes.string,
        groupNumber: PropTypes.string
      })
    })
  }).isRequired,
  onUpdateInsurance: PropTypes.func.isRequired,
  isReceptionistView: PropTypes.bool
};

export default Appointment;