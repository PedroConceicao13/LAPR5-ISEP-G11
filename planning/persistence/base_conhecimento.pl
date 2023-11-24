% Define o modulo
:- module(bc, [building_code/1,floor/3,passage/4,room/2,lift/2,map/2,liga/2,pisos/2,ligacel/2,m/3,position_room/2,position_lift/2,position_entry/2,received_rooms/2]).

% Base de conhecimento
:- dynamic(building_code/1). % buildingCode
:- dynamic(floor/3). % (domain_id, floorNumber,buildingCode)
:- dynamic(passage/4). % ( buildingCodeA, buildingCodeB,floorNumberA, floorNumberB)
:- dynamic(room/2). % (roomNumber, floorId)
:- dynamic(lift/2). % (buildingCode, floorIds)
:- dynamic(map/2).
:- dynamic(liga/2).
:- dynamic(pisos/2).
:- dynamic (ligacel/2).
:- dynamic (m/3).
:- dynamic(position_room/2).
:- dynamic(position_lift/2).
:- dynamic(position_entry/2).
:- dynamic(received_rooms/2).

