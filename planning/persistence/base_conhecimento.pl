% Define o modulo
:- module(bc, [building_code/1]).

% Base de conhecimento
:- dynamic(building_code/1). % buildingCode
%:- dynamic(floor/3). % (floorId, buildingCode, floorNumber)
%:- dynamic(passage/5). % (passageId, buildingCodeA, floorNumberA, buildingCodeB, floorNumberB)
%:- dynamic(lift/2). % (liftId, )
