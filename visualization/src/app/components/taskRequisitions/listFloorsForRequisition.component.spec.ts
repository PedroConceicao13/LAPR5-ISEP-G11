import {ComponentFixture, TestBed} from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FloorService } from '../../service/floor-service.service';
import {ActivatedRoute, Router} from "@angular/router";
import {ListFloorsForRequisitionComponent} from "./ListFloorsForRequisition.component";

describe('ListFloorsForRequisitionComponent', () => {
    let component: ListFloorsForRequisitionComponent;
    let floorService: FloorService;
    let route: ActivatedRoute;
    let router: Router;


    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [RouterTestingModule, ListFloorsForRequisitionComponent],
            providers: [FloorService],
            declarations: []
        })
            .compileComponents();

        route = TestBed.inject(ActivatedRoute);
        router = TestBed.inject(Router);
        floorService = TestBed.inject(FloorService);
        component = new ListFloorsForRequisitionComponent(floorService, route, router);
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should list floors', (done) => {
        const floorList = [{
            domain_id: 1,
            buildingCode: 'B1',
            floorNumber: 1,
            length: 100,
            width: 100,
            description: 'Description 1',
            passages: []
        }, {
            domain_id: 2,
            buildingCode: 'B2',
            floorNumber: 2,
            length: 200,
            width: 200,
            description: 'Description 2',
            passages: []
        }];
        spyOn(floorService, 'listFloorsOfABuilding').and.returnValue(Promise.resolve(floorList));
        component.listFloors('B1');
        setTimeout(() => {
            expect(component.floorList).toEqual(floorList);
            done();
        }, 0);
    });

    it('should handle error on listFloors call', (done) => {
        const error = { message: 'Error occurred' };
        spyOn(floorService, 'listFloorsOfABuilding').and.returnValue(Promise.reject(error));
        spyOn(console, 'error');
        component.listFloors('B1');
        setTimeout(() => {
            expect(console.error).toHaveBeenCalledWith(error);
            done();
        }, 0);
    });

    it('should navigate to correct route on select', () => {
        const router = TestBed.inject(Router);
        const spy = spyOn(router, 'navigate');
        const floorId = 1;
        component.select(floorId);
        expect(spy).toHaveBeenCalledWith(['/selectTwoRoomsForRequisitions/' + floorId + '/' + component.taskType]);
    });
});
