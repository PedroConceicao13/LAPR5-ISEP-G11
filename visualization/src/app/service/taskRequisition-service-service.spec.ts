import { TestBed } from "@angular/core/testing";
import TaskRequisitionRoute from "../routes/taskRequisition-route";
import { TaskRequisitionService } from "./taskRequisition-service.service";

describe("TaskRequisitionService", () => {
  let service: TaskRequisitionService;
  let route: jasmine.SpyObj<TaskRequisitionRoute>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj("TaskRequisitionRoute", ["createSurveillanceTaskRequisition", "createPickUpDeliveryTaskRequisition", "listTaskRequisitions", "approveTask", "declineTask"]);

    TestBed.configureTestingModule({
      providers: [
        TaskRequisitionService,
        { provide: TaskRequisitionRoute, useValue: spy }
      ]
    });

    service = TestBed.inject(TaskRequisitionService);
    route = TestBed.inject(TaskRequisitionRoute) as jasmine.SpyObj<TaskRequisitionRoute>;
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should call createSurveillanceTaskRequisition on route when createSurveillanceTaskRequisition is called on service", () => {
    const description = "desc";
    const type = "Surveillance";
    const phoneNumber = "phone";
    const floorID = "floorID";
    const userID = "userID";
    const roomPickUpID = "roomPickUpID";
    const roomDeliveryID = "roomDeliveryID";

    const jsonMessage = JSON.stringify({
      description: description,
      type: type,
      phoneNumber: phoneNumber,
      floorID: floorID,
      userID: userID,
      roomPickUpID: roomPickUpID,
      roomDeliveryID: roomDeliveryID
    });

    service.createSurveillanceTaskRequisition(description, type, phoneNumber, floorID, userID, roomPickUpID, roomDeliveryID);
    expect(route.createSurveillanceTaskRequisition).toHaveBeenCalledWith(jsonMessage);
  });

  it("should call createPickUpDeliveryTaskRequisition on route when createPickUpDeliveryTaskRequisition is called on service", () => {

    const description = "desc";
    const type = "PickUpDelivery";
    const senderName = "senderName";
    const receiverName = "receiverName";
    const senderContact = "938000123";
    const receiverContact = "912345678";
    const confirmationCode = "99999";
    const userID = "userID";
    const roomPickUpID = "roomPickUpID";
    const roomDeliveryID = "roomDeliveryID";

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

    service.createPickUpDeliveryTaskRequisition(description, type, senderName, receiverName, senderContact, receiverContact,
      confirmationCode, userID, roomPickUpID, roomDeliveryID);
    expect(route.createPickUpDeliveryTaskRequisition).toHaveBeenCalledWith(jsonMessage);
  });

  it('should call listTaskRequisitions on route when listTaskRequisitions is called on service', () => {
    service.listTaskRequisitions();
    expect(route.listTaskRequisitions).toHaveBeenCalled();
  });

  it('should call approveTask on route when approveTask is called on service', () => {
    const taskRequisitionID = "taskRequisitionID";
    service.approveTask(taskRequisitionID);
    expect(route.approveTask).toHaveBeenCalledWith(taskRequisitionID);
  });

  it('should call declineTask on route when declineTask is called on service', () => {
    const taskRequisitionID = "taskRequisitionID";
    service.declineTask(taskRequisitionID);
    expect(route.declineTask).toHaveBeenCalledWith(taskRequisitionID);
  });

});
