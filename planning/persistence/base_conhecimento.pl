% Define o modulo
:- module(bc, [building_code/1,floor/3,passage/5,lift/1,room/2,map/2]).

% Base de conhecimento
:- dynamic(building_code/1). % buildingCode
:- dynamic(floor/3). % (domain_id, floorNumber,buildingCode)
:- dynamic(passage/5). % (passageId, buildingCodeA, floorNumberA, buildingCodeB, floorNumberB)
:- dynamic(room/2). % (roomNumber, floorId)
:- dynamic(lift/1). % liftId
:- dynamic(map/2).

