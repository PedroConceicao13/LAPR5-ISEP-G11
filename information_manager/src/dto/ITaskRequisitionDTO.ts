export default interface ITaskRequisitionDTO {
  phoneNumber: string;
  floorId: string;
  description: string;
  type: string;
  status: string;
  userID: string;
  roomPickUpId: string;
  roomDeliveryId: string;
  senderName: string;
  receiverName: string;
  senderContact: string;
  receiverContact: string;
  confirmationCode: string;
}
