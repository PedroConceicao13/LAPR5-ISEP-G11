import { Injectable } from "@angular/core";
import TaskRequisitionRoute from "../routes/taskRequisition-route";

@Injectable({
  providedIn: "root"
})
export class TaskRequisitionService {
  private route: TaskRequisitionRoute;

  constructor() {
    this.route = new TaskRequisitionRoute();
  }

  createTaskRequisition(taskType: string, senderName: string, receiverName: string, senderContact: string, receiverContact: string, roomPickUpId: string, roomDeliveryId: string, confirmationCode: string, phoneNumber: string, description: string, userId: string) {
    const jsonMessage = JSON.stringify({
      taskType: taskType,
      senderName: senderName,
      receiverName: receiverName,
      senderContact: senderContact,
      receiverContact: receiverContact,
      roomPickUpId: roomPickUpId,
      roomDeliveryId: roomDeliveryId,
      confirmationCode: confirmationCode,
      phoneNumber: phoneNumber,
      description: description,
      userId: userId
    });
    return this.route.createTaskRequisition(jsonMessage);
  }

  listTaskRequisitions() {
    return this.route.listTaskRequisitions();
  }
}
