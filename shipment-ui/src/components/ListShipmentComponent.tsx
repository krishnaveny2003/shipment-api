
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  deleteShipment,
  getShipments
} from '../services/ShipmentService';

import type { Shipment } from '../types/Shipment';

// Status badge colors
const badgeClass = (status: string): string => {
  if (status === 'DELIVERED') {
    return 'bg-success';
  }

  if (status === 'IN_TRANSIT') {
    return 'bg-warning text-dark';
  }

  return 'bg-secondary';
};

const ListShipmentComponent: React.FC = () => {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();

  // Fetch all shipments
  useEffect(() => {
    const fetchShipments = async () => {
      try {
        const data = await getShipments();
        setShipments(data);
        setErrorMessage('');
      } catch (error) {
        console.error('Failed to fetch shipments:', error);

        setErrorMessage(
          'Could not load the shipments. Is the back end running?'
        );
      }
    };

    fetchShipments();
  }, []);

  // Navigate to Add Shipment form
  const handleAddShipment = () => {
    navigate('/add-shipment');
  };

  // Navigate to Update Shipment form
  const handleUpdate = (id: string) => {
    navigate(`/update-shipment/${id}`);
  };

  // Delete a shipment
  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this shipment?')) {
      return;
    }

    try {
      await deleteShipment(id);

      // Remove deleted shipment from the list
      setShipments((prev) =>
        prev.filter((shipment) => shipment.id !== id)
      );

      setErrorMessage('');
    } catch (error) {
      console.error('Failed to delete shipment:', error);

      setErrorMessage('Could not delete the shipment.');
    }
  };

  return (
    <div>
      <h3 className="mb-4">
        Shipment List
        <span className="badge bg-primary ms-2">
          {shipments.length}
        </span>
      </h3>

      {/* Add Shipment Button */}
      <div className="mb-3">
        <button
          className="btn btn-primary"
          onClick={handleAddShipment}
        >
          + Add Shipment
        </button>
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="alert alert-danger">
          {errorMessage}
        </div>
      )}

      {/* Shipment Table */}
      {shipments.length === 0 && !errorMessage ? (
        <div className="alert alert-info">
          No shipments found.
        </div>
      ) : (
        !errorMessage && (
          <div className="table-responsive">
            <table className="table table-bordered table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Sender</th>
                  <th>Receiver</th>
                  <th>Destination</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {shipments.map((shipment) => (
                  <tr key={shipment.id}>
                    <td>{shipment.id}</td>

                    <td>{shipment.senderName}</td>

                    <td>{shipment.receiverName}</td>

                    <td>{shipment.destination}</td>

                    <td>
                      <span
                        className={`badge ${badgeClass(shipment.status)}`}
                      >
                        {shipment.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleUpdate(shipment.id)}
                      >
                        Update
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(shipment.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
};

export default ListShipmentComponent;
