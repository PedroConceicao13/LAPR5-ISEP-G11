import { Result } from "../core/logic/Result";
import https from "https";
import { Service } from "typedi";
import axios from "axios";
import ITaskService from "./IServices/ITaskService";
import http from "http";

@Service()
export default class TaskService implements ITaskService {
  constructor() {
  }

  axiosInstance = axios.create({
    httpsAgent: new https.Agent({
      rejectUnauthorized: false
    })
  });

  public async getAllTasks(): Promise<Result<any[]>> {


    const apiUrl = "http://localhost:6000/api/Tasks";

    try {
      const response = await this.axiosInstance.get<any[]>(apiUrl);
      const tasks = response.data;

      console.log("All Tasks:", tasks);
      return Result.ok(tasks);
    } catch (error) {
      console.error("Error fetching Tasks:", error.message);
      throw error;
    }
  }

  public async getOrderedTasksAllOptions()  {
    const url = `http://127.0.0.1:5000/tasks`;
    console.log(url);
    return new Promise((resolve, reject) => {
      http.get(url, (res) => {
        let data = '';

        // A chunk of data has been received.
        res.on('data', (chunk) => {
          data += chunk;
        });

        // The whole response has been received.
        res.on('end', () => {
          console.log(data);
          const index = data.indexOf('{');
          const jsonString = data.substring(index);
          const pathData = JSON.parse(jsonString);
          console.log(pathData);
          resolve(pathData);
        });

      }).on('error', (err) => {
        console.log("Error: " + err.message);
        reject(err.message);
      });
    });
  }

  public async getOrderedTasksGenetic() {
    const url = `http://127.0.0.1:5000/tasks/genetic`;
    console.log(url);
    return new Promise((resolve, reject) => {
      http.get(url, (res) => {
        let data = '';

        // A chunk of data has been received.
        res.on('data', (chunk) => {
          data += chunk;
        });

        // The whole response has been received.
        res.on('end', () => {
          console.log(data);
          const index = data.indexOf('{');
          const jsonString = data.substring(index);
          const pathData = JSON.parse(jsonString);
          console.log(pathData);
          resolve(pathData);
        });

      }).on('error', (err) => {
        console.log("Error: " + err.message);
        reject(err.message);
      });
    });
  }
  public async startTasks() {


    const apiUrl = "http://localhost:6000/api/Tasks/Start";
    try {
      const response = await this.axiosInstance.patch<any[]>(apiUrl);
    } catch (error) {
      console.error("Error fetching Tasks:", error.message);
      throw error;
    }
  }
}
