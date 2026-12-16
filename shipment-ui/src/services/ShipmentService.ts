
import axios from 'axios';
import type { Shipment, ShipmentInput } from '../types/Shipment';

const API_URL = 'http://localhost:8080/api/shipments';

// Get all shipments
export const getShipments = async (): Promise<Shipment[]> => {
  const response = await axios.get<Shipment[]>(API_URL);
  return response.data;
};

// Add a new shipment
export const addShipment = async (
  shipment: ShipmentInput
): Promise<Shipment> => {
  const response = await axios.post<Shipment>(API_URL, shipment);
  return response.data;
};
