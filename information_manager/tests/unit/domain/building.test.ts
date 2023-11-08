import "reflect-metadata";
// @ts-ignore
import assert from "assert";
import { Building } from "../../../src/domain/building/building";

describe('Building', () => {

    it('should return a valid building', async () => {
        const buildingDTO = {
            buildingCode: 'B123',
            name: 'Building 1',
            maxLength: 20,
            maxWidth: 30,
            description: 'description',
        };

        const building = Building.create(buildingDTO);

        assert(building.isSuccess);
    });

  it('should fail when buildingCode is undefined', async () => {
    const buildingDTO = {
      buildingCode: undefined,
      name: 'Building 1',
      maxLength: 20,
      maxWidth: 30,
      description: 'description',
    };
    const building = Building.create(buildingDTO);
    assert(building.isFailure);
  });

  it('should return an invalid building', async () => {
    const buildingDTO = {
      buildingCode: 'B123',
      name: 'Building 1',
      maxLength: undefined,
      maxWidth: 30,
      description: 'description',
    };

    const building = Building.create(buildingDTO);

    assert(building.isFailure);
  });

  it('should fail when buildingCode is more than 5 characters long', () => {
    const buildingDTO = {
      buildingCode: 'BuildingCode',
      maxLength: 100,
      maxWidth: 80,
      name: 'Sample Building',
      description: 'This is a sample building',
    };

    const building = Building.create(buildingDTO);
    assert(building.isFailure);
  });

  it('should fail when buildingCode is null', () => {
    const buildingDTO = {
      buildingCode: '123',
      maxLength: 100,
      maxWidth: 80,
      name: 'Sample Building',
      description: 'This is a sample building',
    };

    const building = Building.create(buildingDTO);
    building.getValue().buildingCode = 'abc';
    assert(building.getValue().buildingCode !== buildingDTO.buildingCode);

  });



  it('should fail when buildingCode contains non-alphanumeric characters', () => {
    const buildingDTO = {
      buildingCode: 'B123@',
      maxLength: 100,
      maxWidth: 80,
      name: 'Sample Building',
      description: 'This is a sample building',
    };

    const building = Building.create(buildingDTO);
    assert(building.isFailure);
  });

  it('should ', () => {
    const buildingDTO = {
      buildingCode: 'B123',
      maxLength: 100,
      maxWidth: 80,
      name: 'Sample Building',
      description: 'This is a sample building',
    };

    const building = Building.create(buildingDTO);
    assert(building.isSuccess);
  });



    it('should return a valid building with name and description undefined', async () => {
        const buildingDTO = {
            buildingCode: 'B123',
            maxLength: 20,
            maxWidth: 30,
            name: undefined,
            description: undefined,
        };

        const building = Building.create(buildingDTO);

        assert(building.isSuccess);
    });

    it ('should return domainId of building', async () => {
        const buildingDTO = {
            buildingCode: 'B123',
            name: 'Building 1',
            maxLength: 20,
            maxWidth: 30,
            description: 'description',
        };

        const building = Building.create(buildingDTO);
        assert(building.getValue().id !== undefined);
    });

    it ('should return buildingCode of building', async () => {
        const buildingDTO = {
            buildingCode: 'B123',
            name: 'Building 1',
            maxLength: 20,
            maxWidth: 30,
            description: 'description',
        };

        const building = Building.create(buildingDTO);
        assert(building.getValue().buildingCode === "B123");
    });

    it ('should return name of building', async () => {
        const buildingDTO = {
            buildingCode: 'B123',
            name: 'Building 1',
            maxLength: 20,
            maxWidth: 30,
            description: 'description',
        };

        const building = Building.create(buildingDTO);
        assert(building.getValue().name === "Building 1");
    });

    it ('should return maxLength, maxWidth and description of building', async () => {
        const buildingDTO = {
            buildingCode: 'B123',
            name: 'Building 1',
            maxLength: 20,
            maxWidth: 30,
            description: 'description',
        };

        const building = Building.create(buildingDTO);
        assert(building.getValue().maxLength === buildingDTO.maxLength &&
                building.getValue().maxWidth === buildingDTO.maxWidth &&
                building.getValue().description === buildingDTO.description);
    });

    it('should return a valid building with name undefined', async () => {
        const buildingDTO = {
            buildingCode: 'B123',
            maxLength: 20,
            maxWidth: 30,
            description: 'description',
            name: undefined,
        };

        const building = Building.create(buildingDTO);

        assert(building.isSuccess);
    });

    it('should return a valid building with description undefined', async () => {
        const buildingDTO = {
            buildingCode: 'B123',
            maxLength: 20,
            maxWidth: 30,
            description: undefined,
            name: 'name',
        };

        const building = Building.create(buildingDTO);

        assert(building.isSuccess);
    });

    it('should fail when name is more than 50 characters long', async () => {
        const buildingDTO = {
            buildingCode: 'B123',
            maxLength: 20,
            maxWidth: 30,
            description: 'description',
            name: 'This name is definitely more than fifty characters long, which is not allowed.',
        };

        const building = Building.create(buildingDTO);

        assert(building.isFailure);
    });

  it('should fail when name contains non-alphanumeric characters', async () => {
    const buildingDTO = {
      buildingCode: 'B123',
      maxLength: 20,
      maxWidth: 30,
      description: 'description',
      name: 'name@1',
    };

    const building = Building.create(buildingDTO);

    assert(building.isFailure);
  });

  it('should create a valid building with spaces on the name', async () => {
    const buildingDTO = {
      buildingCode: 'EDP',
      name: 'Building P',
      maxLength: 20,
      maxWidth: 30,
      description: 'description'
    }

    const building = Building.create(buildingDTO);

    assert(building.isSuccess);
    assert(building.getValue().buildingCode === buildingDTO.buildingCode);
    assert(building.getValue().maxLength === buildingDTO.maxLength);
    assert(building.getValue().description === buildingDTO.description);
    assert(building.getValue().name === buildingDTO.name);
  });


    it('should fail when description is invalid', async () => {
        const buildingDTO = {
            buildingCode: 'B123',
            maxLength: 20,
            maxWidth: 30,
            description:'The college building is a grand structure, standing tall amidst the greenery of the campus. Its red brick facade, punctuated by large windows, exudes an air of academic gravitas. As you enter, you’re greeted by a spacious lobby, with a reception desk to one side and comfortable seating areas to the other.',
            name: 'name',
        };

        const building = Building.create(buildingDTO);

        assert(building.isFailure);
    });


    it ('should set maxLength, maxWidth and description of room', async () => {
        const buildingDTO = {
            buildingCode: 'B123',
            name: 'Building 1',
            maxLength: 20,
            maxWidth: 30,
            description: 'description',
        };

        const newBuildingDTO = {
            buildingCode: 'B123',
            name:'Building 2',
            maxLength: 10,
            maxWidth: 20,
            description: "new description",
        };

        const oldBuilding = Building.create(buildingDTO).getValue();

        // Edit the properties
        Building.edit(oldBuilding, newBuildingDTO);

        assert(oldBuilding.name === newBuildingDTO.name &&
                oldBuilding.maxLength === newBuildingDTO.maxLength &&
                oldBuilding.maxWidth === newBuildingDTO.maxWidth &&
                oldBuilding.description === newBuildingDTO.description);

    });
});
