import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getShipments } from '../services/ShipmentService';
import type { Shipment } from '../types/Shipment';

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

  // Navigation
  const navigate = useNavigate();

  const handleAddShipment = () => {
    navigate('/add-shipment');
  };

  // Fetch shipments from backend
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
