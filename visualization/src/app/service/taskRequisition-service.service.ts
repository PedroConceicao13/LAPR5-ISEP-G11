import { Injectable } from "@angular/core";
import TaskRequisitionRoute from "../routes/taskRequisition-route";

@Injectable({
  providedIn: "root"
})
export class TaskRequisitionService {
  route: TaskRequisitionRoute;

  constructor(route: TaskRequisitionRoute) {
    this.route = route;
  }

  createSurveillanceTaskRequisition(description: string, type: string, phoneNumber: string, floorID: string, userID: string,
                                    roomPickUpID: string, roomDeliveryID: string) {

    const jsonMessage = JSON.stringify({
      description: description,
      type: type,
      phoneNumber: phoneNumber,
      floorID: floorID,
      userID: userID,
      roomPickUpID: roomPickUpID,
      roomDeliveryID: roomDeliveryID
    });

    return this.route.createSurveillanceTaskRequisition(jsonMessage);
  }

  createPickUpDeliveryTaskRequisition(description: string, type: string, senderName: string, receiverName: string, senderContact: string,
                                      receiverContact: string, confirmationCode: string, userID: string, roomPickUpID: string,
                                      roomDeliveryID: string) {

    const jsonMessage = JSON.stringify({
      description: description,
      type: type,
      senderName: senderName,
      receiverName: receiverName,
      senderContact: senderContact,
      receiverContact: receiverContact,
      confirmationCode: confirmationCode,
      userID: userID,
      roomPickUpID: roomPickUpID,
      roomDeliveryID: roomDeliveryID
    });

    return this.route.createPickUpDeliveryTaskRequisition(jsonMessage);
  }

  /*createTaskRequisition(taskType: string, senderName: string, receiverName: string, senderContact: string, receiverContact: string, roomPickUpId: string, roomDeliveryId: string, confirmationCode: string, phoneNumber: string, description: string, userId: string) {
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
  }*/

  listTaskRequisitions() {
    return this.route.listTaskRequisitions();
  }

  approveTask(taskRequisitionId: string) {
    return this.route.approveTask(taskRequisitionId);
  }

  declineTask(taskRequisitionId: string) {
    return this.route.declineTask(taskRequisitionId);
  }

}
