import IMapService from "./IServices/IMapService";
import {Inject, Service} from "typedi";
import config from "../../config";
import IMapRepo from "./IRepos/IMapRepo";
import MapDTO from "../dto/IMapDTO";
import {Result} from "../core/logic/Result";
import IFloorRepo from "./IRepos/IFloorRepo";
import {FloorMap} from "../domain/map";
import {MapMap} from "../mappers/MapMap";
import * as fs from "fs";
import path from "path";
import * as http from "http";
import {toString} from "lodash";
import {UniqueEntityID} from "../core/domain/UniqueEntityID";

@Service()
export default class MapService implements IMapService {
    constructor(
        @Inject(config.repos.map.name) private mapRepo: IMapRepo,
        @Inject(config.repos.floor.name) private floorRepo: IFloorRepo
    ) {
    }

    public async getFloorMap(floorId: string): Promise<Result<String>> {
        try {
            const floorMap = await this.mapRepo.findByFloorId(floorId);

            if (floorMap.isFailure) {
                return Result.fail<String>("FloorMap not found");
            }

            const maze = floorMap.getValue().maze;
            const ground = floorMap.getValue().ground;
            const wall = floorMap.getValue().wall;
            const player = floorMap.getValue().player;

            const combinedJSON = {
                maze: maze,
                ground: ground,
                wall: wall,
                player: player
            };

            const jsonString = JSON.stringify(combinedJSON);


            const dirPath = path.join(__dirname, "..", "..", "..", "visualization", "src", "assets", "mazes");

            console.log(dirPath);


            // const floor = await this.floorRepo.findByDomainId(floorId.toString());
            //
            // if (floor === null) {
            //   return Result.fail<String>("Floor not found");
            // }

            let fileName = floorId + ".json";

            fs.writeFile(path.join(dirPath, fileName), jsonString, (err) => {
                if (err) {
                    throw err;
                }
                console.log("JSON data is saved.");
            });

            const relativePath = path.join(".", "..", "..", "assets", "mazes", fileName);


            const floorMapDTO = MapMap.toDTO(floorMap.getValue()) as MapDTO;

            return Result.ok<String>(relativePath);
        } catch (e) {
            throw e;
        }
    }

    public async createFloorMap(floorId: string, file: any): Promise<Result<MapDTO>> {

        try {

            console.log("BACKEND" + floorId);

            const floorExists = await this.floorRepo.findByDomainId(floorId);

            console.log(floorExists);

            if (floorExists === null) {
                return Result.fail<MapDTO>("Floor not found");
            }

            let fileContent: { maze: any; ground: any; wall: any; player: any; };

            await readJSONFile(file.path).then((content) => {
                fileContent = content;
                console.log(fileContent);
            }).catch((error) => {
                    console.log("DEU ERRO" + error);
                    return Result.fail<MapDTO>(error);
                }
            );

            const floorProps = {
                floorId: floorId,
                maze: fileContent.maze,
                ground: fileContent.ground,
                wall: fileContent.wall,
                player: fileContent.player
            };

            console.log("rooms test:");
            console.log(floorProps.maze.rooms);
            console.log(floorProps.maze.elevators);
            console.log("rooms test end");

            console.log("Exit/PassageWay test:");
            console.log(floorProps.maze.exitLocation[0].passageId);
            console.log(floorProps.maze.exitLocation[0].position);
            console.log("Exit/PassageWay test end");

            const floorMapOrError = FloorMap.create(floorProps);

            console.log(floorMapOrError);

            if (floorMapOrError.isFailure) {
                console.log("error creating the map");
                return Result.fail<MapDTO>("floorMapOrError.errorValue()");
            }

            const floorMapResult = floorMapOrError.getValue();

            await this.mapRepo.save(floorMapResult);

            console.log("map saved");

            const floorMapDTOResult = MapMap.toDTO(floorMapResult) as MapDTO;

            return Result.ok<MapDTO>(floorMapDTOResult);
        } catch (e) {
            throw e;
        }

        function readJSONFile(filePath: string): Promise<any> {
            return new Promise((resolve, reject) => {

                fs.readFile(filePath, "ascii", (err, data) => {
                    if (err) {
                        reject(err);
                    } else {
                        try {
                            const jsonData = JSON.parse(data);
                            resolve(jsonData);
                        } catch (error) {
                            reject(error);
                        }
                    }
                });
            });
        }
    }

    // @ts-ignore
    public async getAllFloorMaps(): Promise<Result<String[]>> {

        try {
            const floorMaps = await this.mapRepo.findAll();

            if (floorMaps.isFailure) {
                return Result.fail<String[]>("FloorMap not found");
            }

            const combinedJSON: any [] = [];

            for (let i = 0; i < floorMaps.getValue().length; i++) {
                const floorId = floorMaps.getValue()[i].floorId;
                const maze = floorMaps.getValue()[i].maze.map;
                const passages = floorMaps.getValue()[i].maze.exitLocation;
                const rooms = floorMaps.getValue()[i].maze.rooms;
                const elevators = floorMaps.getValue()[i].maze.elevators;
                let floor = await this.floorRepo.findByDomainId(floorId.toString());
                let str = floor.buildingCode+toString(floor.floorNumber);

                  const initialJSON = {
                    floorId: str,
                    maze: maze,
                    passages: passages,
                    rooms: rooms,
                    elevators: elevators
                  };
                  combinedJSON.push(initialJSON);
            }

            return Result.ok<String[]>(combinedJSON);
        } catch (e) {
            throw e;
        }


    }



  // @ts-ignore
  public async getPaths(roomNumberA: string, roomNumberB: string)  {
    const url = `http://127.0.0.1:5000/rooms?param1=${roomNumberA}&param2=${roomNumberB}`;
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

          const building = pathData.building;
          const floor = pathData.floor;
          const path = pathData.path;
          const pathJSON = {
            building: building,
            floor: floor,
            path: path
          };
          console.log(pathJSON);
          resolve(pathJSON);
        });

      }).on('error', (err) => {
        console.log("Error: " + err.message);
        reject(err.message);
      });
    });
  }



    /* public async importMap(floorMapDTO: MapDTO): Promise<Result<MapDTO>> {
      try {
        await this.globalValidation(floorMapDTO);

        const mapOrError = await Map.import(floorMapDTO);
        if (mapOrError.isFailure) {
          return Result.fail<MapDTO>(mapOrError.errorValue());
        }

        const savedMap = await this.mapRepo.save(mapOrError.getValue());

        const mapDTOResult = await MapMap.toDTO(savedMap) as MapDTO;
        return Result.ok<MapDTO>(mapDTOResult);
      } catch (e) {
        return Result.fail<MapDTO>(e);
      }
    }

    private async globalValidation(mapDTO: MapDTO) {
      // check if floor exists
      const floor = await this.floorRepo.findByDomainId(mapDTO.floorId);
      if (floor === null) throw new Error("Floor not found");

      // check if map is valid
      const size = mapDTO.map.at(0).length;
      if (mapDTO.map.some((row) => row.length !== size)) throw new Error("Map is not valid");
    } */
}

