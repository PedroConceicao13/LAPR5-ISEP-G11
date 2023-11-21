:- module(repo, [save_buildings/1]).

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