
export interface Shipment {
  id: string;
  senderName: string;
  receiverName: string;
  destination: string;
  status: string;
}

export type ShipmentInput = Omit<Shipment, 'id'>;

// The data sent to the API when creating or updating.
// The id is not needed because MongoDB generates it.
