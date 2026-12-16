
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { STATUS_OPTIONS } from '../data/statuses';
import type { ShipmentInput } from '../types/Shipment';
import { addShipment } from '../services/ShipmentService';

const ShipmentFormComponent: React.FC = () => {
  const [formData, setFormData] = useState<ShipmentInput>({
    senderName: '',
    receiverName: '',
    destination: '',
    status: 'PENDING',
  });

  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit shipment to backend API
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (
      !formData.senderName.trim() ||
      !formData.receiverName.trim() ||
      !formData.destination.trim()
    ) {
      setErrorMessage('All fields are required!');
      return;
    }

    try {
      await addShipment(formData);

      // Navigate only after successful saving
      navigate('/');
    } catch (error) {
      console.error('Failed to add shipment:', error);

      setErrorMessage(
        'An error occurred while saving the shipment.'
      );
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">Add Shipment</h3>
        </div>

        <div className="card-body">
          {errorMessage && (
            <div className="alert alert-danger">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Sender Name */}
            <div className="mb-3">
              <label className="form-label">Sender Name</label>
              <input
                type="text"
                name="senderName"
                className="form-control"
                placeholder="Enter sender name"
                value={formData.senderName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Receiver Name */}
            <div className="mb-3">
              <label className="form-label">Receiver Name</label>
              <input
                type="text"
                name="receiverName"
                className="form-control"
                placeholder="Enter receiver name"
                value={formData.receiverName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Destination */}
            <div className="mb-3">
              <label className="form-label">Destination</label>
              <input
                type="text"
                name="destination"
                className="form-control"
                placeholder="Enter destination"
                value={formData.destination}
                onChange={handleChange}
                required
              />
            </div>

            {/* Status */}
            <div className="mb-3">
              <label className="form-label">Status</label>
              <select
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-success">
              Add Shipment
            </button>

            <button
              type="button"
              className="btn btn-secondary ms-2"
              onClick={() => navigate('/')}
            >
              Cancel
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ShipmentFormComponent;
