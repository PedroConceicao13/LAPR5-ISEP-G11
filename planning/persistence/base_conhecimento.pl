% Define o modulo
:- module(bc, [building_code/1,floor/3,passage/4,room/2,lift/2,map/2,liga/2,pisos/2,ligacel/2,m/3,passage2/4,test/2, edge/3,node/2]).

% Base de conhecimento
:- dynamic(building_code/1). % buildingCode
:- dynamic(floor/3). % (domain_id, floorNumber,buildingCode)
:- dynamic(passage/4). % ( buildingCodeA, buildingCodeB,floorNumberA, floorNumberB)
:- dynamic(room/2). % (roomNumber, floorId)
:- dynamic(lift/2). % (buildingCode, floorIds)
:- dynamic(map/2). % (floorId, map)
:- dynamic(liga/2). % (cel1, cel2)
:- dynamic(pisos/2).  % (floorCode, floors)
:- dynamic (ligacel/2). % (cel1, cel2)
:- dynamic (m/3). % (col, lin, 0/1)
:- dynamic (passage2/4). % (buildingCodeA, buildingCodeB,floorNumberA, floorNumberB)
:- dynamic (test/2).
:- dynamic (edge/3).
:- dynamic (node/2).
