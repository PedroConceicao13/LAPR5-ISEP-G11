import {ComponentFixture, TestBed} from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { BuildingService } from '../../service/building-service.service';
import {ActivatedRoute, Router} from "@angular/router";
import {ListBuildingsForRequisitionComponent} from "./ListBuildingsForRequisition.component";

describe('ListBuildingsForRequisitionComponent', () => {
    let component: ListBuildingsForRequisitionComponent;
    let buildingService: BuildingService;
    let router: Router;
    let route: ActivatedRoute;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [RouterTestingModule, ListBuildingsForRequisitionComponent],
            providers: [BuildingService],
            declarations: []
        })
            .compileComponents();

        buildingService = TestBed.inject(BuildingService);
        route = TestBed.inject(ActivatedRoute);
        router = TestBed.inject(Router);
        component = new ListBuildingsForRequisitionComponent(buildingService, route, router);
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should list buildings', (done) => {
        const buildingList = [{
            buildingCode: 'B1',
            name: 'Building 1',
            maxLength: 100,
            maxWidth: 100,
            description: 'Description 1'
        }, {
            buildingCode: 'B2',
            name: 'Building 2',
            maxLength: 200,
            maxWidth: 200,
            description: 'Description 2'
        }];
        spyOn(buildingService, 'listBuildings').and.returnValue(Promise.resolve(buildingList));
        component.listBuildings();
        setTimeout(() => {
            expect(component.buildingList).toEqual(buildingList);
            done();
        }, 0);
    });

    it('should handle error on listBuildings call', (done) => {
        const error = { message: 'Error occurred' };
        spyOn(buildingService, 'listBuildings').and.returnValue(Promise.reject(error));
        spyOn(console, 'error');
        component.listBuildings();
        setTimeout(() => {
            expect(console.error).toHaveBeenCalledWith(error);
            done();
        }, 0);
    });

    it('should navigate to correct route on select', () => {
        const router = TestBed.inject(Router);
        const spy = spyOn(router, 'navigate');
        const buildingCode = 'B1';
        component.select(buildingCode);
        expect(spy).toHaveBeenCalledWith(['/floorListForRequisition/' + buildingCode + '/' + component.taskType]);
    });
});
