import { Inject, Service } from "typedi";
import ITaskRequisitionService from "./IServices/ITaskRequisitionService";
import config from "../../config";
import axios from "axios";
import https from "https"
import { Result } from "../core/logic/Result";
import ISurveillanceTaskRequisitionDTO from "../dto/ITaskRequisitionDTO";
import ITaskRequisitionDTO from "../dto/ITaskRequisitionDTO";


@Service()
export default class TaskRequisitionService implements ITaskRequisitionService {
  constructor(
  ) {
  }

  axiosInstance = axios.create({
    httpsAgent: new https.Agent({
      rejectUnauthorized: false
    })
  });

  public async getAllTaskRequisitions(): Promise<Result<any[]>> {

    const apiUrl = 'http://localhost:6000/api/taskRequisitions';

    try {
      const response = await this.axiosInstance.get<ISurveillanceTaskRequisitionDTO[]>(apiUrl);
      const taskRequisitions = response.data;

      console.log('All TaskRequisitions:', taskRequisitions);
      return Result.ok(taskRequisitions);
    } catch (error) {
      console.error('Error fetching TaskRequisitions:', error.message);
      throw error;
    }
  }

  public async createTaskRequisition(taskRequisitionDTO: ITaskRequisitionDTO): Promise<Result<any>> {

    const agent = new https.Agent({
      rejectUnauthorized: false, // This allows self-signed certificates
    });

    const apiUrl = 'http://localhost:6000/api/taskRequisitions';

    try {
      const response = await this.axiosInstance.post<ISurveillanceTaskRequisitionDTO>(apiUrl, taskRequisitionDTO, { httpsAgent: agent });
      const taskRequisition = response.data;

      console.log('TaskRequisition:', taskRequisition);
      return Result.ok(taskRequisition);
    } catch (error) {
      console.error('Error creating TaskRequisition:', error.message);
      throw error;
    }
  }

  public async approveTaskRequisition(taskRequisitionId: string): Promise<Result<any>> {

    const agent = new https.Agent({
      rejectUnauthorized: false, // This allows self-signed certificates
    });

    const apiUrl = 'http://localhost:6000/api/Tasks/' + taskRequisitionId;

    try{
      const response = await this.axiosInstance.post<any>(apiUrl, { httpsAgent: agent });
      const taskRequisition = response.data;

      console.log('TaskRequisition:', taskRequisition);
      return Result.ok(taskRequisition);
    } catch (error) {
      console.error('Error fetching TaskRequisition:', error.message);
      throw error;
    }

  }

  public async refuseTaskRequisition(taskRequisitionId: string): Promise<Result<any>> {

    const agent = new https.Agent({
      rejectUnauthorized: false, // This allows self-signed certificates
    });

    console.log("I AM ON BACKEND");

    const apiUrl = 'http://localhost:6000/api/TaskRequisitions/' + taskRequisitionId;

    try{
      const response = await this.axiosInstance.patch<any>(apiUrl, { httpsAgent: agent });
      const taskRequisition = response.data;

      console.log('TaskRequisition:', taskRequisition);
      return Result.ok(taskRequisition);
    } catch (error) {
      console.error('Error fetching TaskRequisition:', error.message);
      throw error;
    }
  }

}
