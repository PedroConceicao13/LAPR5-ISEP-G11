% Define o modulo
:- module(bc, [building_code/1,floor/3,passage/4,room/2,lift/2,map/5,liga/2,pisos/2,ligacel/2,m/3,passage2/4,edge/3,node/2, passages_position/3, rooms_position/3, lifts_position/2, task/3,task_distance/3, tarefas/1]).

% Base de conhecimento
:- dynamic(building_code/1). % buildingCode
:- dynamic(floor/3). % (domain_id, floorNumber,buildingCode)
:- dynamic(passage/4). % ( buildingCodeA, buildingCodeB,floorNumberA, floorNumberB)
:- dynamic(room/2). % (roomNumber, floorId)
:- dynamic(lift/2). % (buildingCode, floorIds)
:- dynamic(map/5). % (floorId, map, passages, rooms, lifts)
:- dynamic(liga/2). % (cel1, cel2)
:- dynamic(pisos/2).  % (floorCode, floors)
:- dynamic (ligacel/2). % (cel1, cel2)
:- dynamic (m/3). % (col, lin, 0/1)
:- dynamic (passage2/4). % (buildingCodeA, buildingCodeB,floorNumberA, floorNumberB)
:- dynamic (edge/3).
:- dynamic (node/2).
:- dynamic (passages_position/3).
:- dynamic (rooms_position/3).
:- dynamic (lifts_position/2).
:- dynamic (task/3).
:- dynamic (task_distance/3).
:- dynamic (tarefas/1).
