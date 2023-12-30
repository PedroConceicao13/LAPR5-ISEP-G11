export interface Task {
  senderName: string;
  receiverName: string;
  senderContact: string;
  receiverContact: string;
  roomPickUpID: string;
  roomDeliveryID: string;
  confirmationCode: string;
  id: string;
  description: string;
  type: string;
  status: string;
  userID: string;
  taskRequisitionID: string;
  // Surveillance
  phoneNumber: string;
  floorID: string;
}
