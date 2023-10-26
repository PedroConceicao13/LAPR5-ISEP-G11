import { instance, mock, verify, when } from "ts-mockito";
import IBuildingRepo from "../../../src/services/IRepos/IBuildingRepo";
import IFloorRepo from "../../../src/services/IRepos/IFloorRepo";
import IFloorService from "../../../src/services/IServices/IFloorService";
import { expect } from 'chai';
import FloorService from "../../../src/services/floorService";
import { Building } from "../../../src/domain/building";
import { Floor } from "../../../src/domain/floor";

    describe('FloorService', function(){

    let BuildingRepo: IBuildingRepo;
    let FloorRepo: IFloorRepo;
    let floorService: IFloorService;

    beforeEach(function(){
        BuildingRepo = mock<IBuildingRepo>();
        FloorRepo = mock<IFloorRepo>();
        floorService = new FloorService(instance(FloorRepo), instance(BuildingRepo));
    });



    afterEach(function(){
    });

    it('should return a failure result when the building does not exist', async function() {
        const buildingCode = 'invalid';
            const floorDTO = {
              floorNumber: 1,
              length: 50,
              width: 50,
              buildingCode: 'invalid',
              description: 'description',
              domainID: '123123123123123',
            };
            when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(undefined as any));

            const result = await floorService.createFloor(floorDTO);

            try{
                expect(result.isFailure).to.be.true;
                expect(result.error).to.equal('Building not found');
            }
            catch(e){
                if(e.message !== 'Building not found'){
                    throw e;
                }
            }
            verify(BuildingRepo.findByCode(buildingCode)).once();
        });

    it('should return a failure result when the floor already exists', async function() {
      const buildingCode = 'EDB';
      const floorNumber = 10;
      const floorDTO = {
        floorNumber,
        length: 30,
        width: 20,
        buildingCode,
        description: 'Floor of building EDB',
        domainID : "123123123123123"
      };

      const buildingMock = mock<Building>();
      const floorMock = mock<Floor>();

      when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(instance(buildingMock)));
      when(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorNumber)).thenReturn(Promise.resolve(instance(floorMock)));

      const result = await floorService.createFloor(floorDTO);

      try {
        expect(result.isFailure).to.be.true;
        expect(result.error).to.equal('Floor number already exists in building');
      } catch (e) {
        if (e.message !== 'Floor number already exists in building') {
          throw e;
        }
      }

      verify(BuildingRepo.findByCode(buildingCode)).once();
      verify(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorNumber)).once();
    });

    });
