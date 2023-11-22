import { Inject, Service } from "typedi";
import config from "../../config";
import IFloorRepo from "./IRepos/IFloorRepo";
import * as fs from "fs";
import IFloorMapService from "./IServices/IFloorMapService";
import { Result } from "../core/logic/Result";
import IFloorMapRepo from "./IRepos/IFloorMapRepo";
import { FloorMapDTO } from "../dto/IFloorMapDTO";
import { FloorMap } from "../domain/floorMap/floorMap";
import { FloorMapMap } from "../mappers/FloorMapMap";
import path from "path";

@Service()
export default class FloorMapService implements IFloorMapService {
  constructor(
    @Inject(config.repos.map.name) private mapRepo: IFloorMapRepo,
    @Inject(config.repos.floor.name) private floorRepo: IFloorRepo
  ) {
  }

  public async getFloorMap(floorId: string): Promise<Result<String>> {
    try {
      const floorMap = await this.mapRepo.findByFloorId(floorId);
      if (floorMap.isFailure) {
        return Result.fail<String>("FloorMap not found");
      }

      const maze = floorMap.getValue().map;

      const combinedJSON = {
        maze: maze,
        ground: {
          size: {
            width: 8,
            height: 0.0625,
            depth: 7
          },
          segments: {
            width: 1,
            height: 1,
            depth: 1
          },
          primaryColor: "0xffffff",
          maps: {
            color: {
              url: "./../../assets/textures/ground_0003_2k_372HqZ/ground_0003_color_2k.jpg"
            },
            ao: {
              url: "./../../assets/textures/ground_0003_2k_372HqZ/ground_0003_ao_2k.jpg",
              intensity: 1
            },
            displacement: {
              url: "",
              scale: 1,
              bias: 0
            },
            normal: {
              url: "./../../assets/textures/ground_0003_2k_372HqZ/ground_0003_normal_opengl_2k.png",
              type: 0,
              scale: {
                x: 2,
                y: 2
              }
            },
            bump: {
              url: "",
              scale: 1
            },
            roughness: {
              url: "./../../assets/textures/ground_0003_2k_372HqZ/ground_0003_roughness_2k.jpg",
              rough: 1
            }
          },
          wrapS: 1,
          wrapT: 1,
          repeat: {
            u: 4,
            v: 4
          },
          magFilter: 1,
          minFilter: 5,
          secondaryColor: "0x6b554b"
        },
        wall: {
          segments: {
            width: 1,
            height: 1
          },
          primaryColor: "0xffffff",
          maps: {
            color: {
              url: "./../../assets/textures/concrete_0007_2k_xtGY5J/concrete_0007_color_2k.jpg"
            },
            ao: {
              url: "./../../assets/textures/concrete_0007_2k_xtGY5J/concrete_0007_ao_2k.jpg",
              intensity: 1
            },
            displacement: {
              url: "",
              scale: 1,
              bias: 0
            },
            normal: {
              url: "./../../assets/textures/concrete_0007_2k_xtGY5J/concrete_0007_normal_opengl_2k.png",
              type: 0,
              scale: {
                x: 2,
                y: 2
              }
            },
            bump: {
              url: "",
              scale: 1
            },
            roughness: {
              url: "./../../assets/textures/concrete_0007_2k_xtGY5J/concrete_0007_roughness_2k.jpg",
              rough: 1
            }
          },
          wrapS: 1,
          wrapT: 0,
          repeat: {
            u: 2,
            v: 1
          },
          magFilter: 1,
          minFilter: 5,
          secondaryColor: "0x6b554b"
        },
        player: {
          initialPosition: [
            3,
            0
          ],
          initialDirection: 90
        }
      };

      const jsonString = JSON.stringify(combinedJSON);

      // Save file on visualization/src/assets/mazes
      const crudePath = path.join(__dirname, "..", "..", "..", "visualization", "src", "assets", "mazes", floorId + ".json");
      fs.writeFile(crudePath, jsonString, (err) => {
        if (err) {
          throw err;
        }
        console.log("JSON data is saved.");
      });

      return Result.ok<String>("./../../assets/mazes/"+floorId+".json");
    } catch (e) {
      return Result.fail<String>(e);
    }
  }

  public async createFloorMap(floorId: string, file: any): Promise<Result<FloorMapDTO>> {
    try {
      const floorExists = await this.floorRepo.findByDomainId(floorId);
      if (floorExists == null) {
        return Result.fail<FloorMapDTO>("Floor not found");
      }

      let fileContent: { maze: any; };
      await readJSONFile(file.path).then((content) => {
        fileContent = content;
      }).catch((error) => {
          return Result.fail<FloorMapDTO>(error);
        }
      );

      console.log(fileContent);

      const floorProps = {
        floorId: floorId,
        map: fileContent.maze
      };

      const floorMapOrError = FloorMap.create(floorProps);
      if (floorMapOrError.isFailure) {
        return Result.fail<FloorMapDTO>("Error creating the map: " + floorMapOrError.errorValue());
      }

      const floorMapResult = floorMapOrError.getValue();

      console.log("map created");

      await this.mapRepo.save(floorMapResult);
      console.log("map saved");

      return Result.ok<FloorMapDTO>(FloorMapMap.toDTO(floorMapResult));
    } catch (e) {
      console.log('failed: '+ e);
      return Result.fail<FloorMapDTO>(e);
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

  getAllFloorMaps(): Promise<Result<String>> {
    return Promise.resolve(undefined);
  }

  // @ts-ignore
  // public async getAllFloorMaps(): Promise<Result<String[]>> {
  //
  //   try {
  //     const floorMaps = await this.mapRepo.findAll();
  //
  //     if (floorMaps.isFailure) {
  //       return Result.fail<String[]>("FloorMap not found");
  //     }
  //
  //     const combinedJSON : any [] = [];
  //
  //     for (let i = 0; i < floorMaps.getValue().length; i++) {
  //       const floorId = floorMaps.getValue()[i].floorId;
  //       const maze = floorMaps.getValue()[i].maze.map;
  //
  //       const initialJSON = {
  //         floorId: floorId,
  //         maze: maze,
  //       };
  //       combinedJSON.push(initialJSON);
  //     }
  //
  //     return Result.ok<String[]>(combinedJSON);
  //   } catch (e) {
  //     throw e;
  //   }
  //

// }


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

