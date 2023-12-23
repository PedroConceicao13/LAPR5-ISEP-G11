export interface TaskRequisition {
  id: string;
  description: string;
  type: string;
  status: string;
  userID: string;
  roomPickUpID: string;
  roomDeliveryID: string;
  // Surveillance
  phoneNumber: string;
  floorID: string;
  // PickUpDelivery
  senderName: string;
  receiverName: string;
  senderContact: string;
  receiverContact: string;
  confirmationCode: string;
}
