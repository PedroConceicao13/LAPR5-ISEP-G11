import { Result } from "../core/logic/Result";
import https from "https";
import { Service } from "typedi";
import axios from "axios";
import ITaskService from "./IServices/ITaskService";

@Service()
export default class TaskService implements ITaskService {
  constructor() {
  }

  public async getAllTasks(): Promise<Result<any[]>> {

    const agent = new https.Agent({
      rejectUnauthorized: false // This allows self-signed certificates
    });

    const apiUrl = "http://localhost:6000/api/Tasks";

    try {
      const response = await axios.get<any[]>(apiUrl, { httpsAgent: agent });
      const tasks = response.data;

      console.log("All Tasks:", tasks);
      return Result.ok(tasks);
    } catch (error) {
      console.error("Error fetching Tasks:", error.message);
      throw error;
    }
  }
}
