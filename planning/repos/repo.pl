:- module(repo, [save_buildings/1,save_floors/1,save_passages/1,save_rooms/1,save_lifts/1,save_maps/1]).

:- use_module('../repos/repo').

% save Buildings
save_buildings([]).
save_buildings([Building|Rest]) :-
    Building = json([buildingCode=BuildingCode | _]),
    % Verifica se já está no sistema
    \+ bc:building_code(BuildingCode), !,
    % Se não estiver salva
    assertz(bc:building_code(BuildingCode)),
    save_buildings(Rest).
save_buildings([_|Rest]) :-
    save_buildings(Rest).

% save Floors
save_floors([]).
save_floors([Floor|Rest]) :-
    Floor = json([_,floorNumber=FloorNumber,_,_,buildingCode=BuildingCode | _]),
    atomic_list_concat([BuildingCode, FloorNumber], Domain_id),
    % Verifica se já está no sistema
    \+ bc:floor(Domain_id, _, _), !,
    % Se não estiver salva
    assertz(bc:floor(Domain_id,FloorNumber, BuildingCode)),
    save_floors(Rest).
save_floors([_|Rest]) :-
    save_floors(Rest).

% save Passages
save_passages([]).
save_passages([Passage|Rest]) :-
    Passage = json([_,buildingCodeA=BuildingCodeA, floorNumberA=FloorNumberA, buildingCodeB=BuildingCodeB, floorNumberB=FloorNumberB | _]),
    % Verifica se já está no sistema
    \+ bc:passage(BuildingCodeA,BuildingCodeB,FloorNumberA,FloorNumberB), !,
    % Se não estiver salva
    assertz(bc:passage(BuildingCodeA, BuildingCodeB, FloorNumberA,  FloorNumberB)),
    save_passages(Rest).
save_passages([_|Rest]) :-
    save_passages(Rest).

% save Rooms
save_rooms([]).
save_rooms([Room|Rest]) :-
    Room = json([roomNumber=RoomNumber,floorId=FloorId | _]),
    % Verifica se já está no sistema
    \+ bc:room(roomNumber, _), !,
    % Se não estiver salva
    assertz(bc:room(RoomNumber, FloorId)),
    save_rooms(Rest).
save_rooms([_|Rest]) :-
    save_rooms(Rest).

% save Lifts
save_lifts([]).
save_lifts([Lift|Rest]) :-
    Lift = json([_,buildingCode = BuildingCode,_, floorIds = FloorIds | _]),
    % Verifica se já está no sistema
    \+ bc:lift(BuildingCode,_), !,
    % Se não estiver salva
    assertz(bc:lift(BuildingCode, FloorIds)),
    save_lifts(Rest).
save_lifts([_|Rest]) :-
    save_lifts(Rest).

% save Maps
save_maps([]).
save_maps([Map|Rest]) :-
    Map = json([floorId=FloorId, maze=Maze, passages=Passages, rooms=Rooms, elevators=Elevators | _]),
    % Verifica se já está no sistema
    \+ bc:map(FloorId, _,_,_,_), !,
    % Se não estiver salva
    assertz(bc:map(FloorId, Maze, Passages, Rooms, Elevators)),
    save_maps(Rest).
save_maps([_|Rest]) :-
    save_maps(Rest).
