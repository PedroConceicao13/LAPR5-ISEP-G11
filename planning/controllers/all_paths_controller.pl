:-module(all_paths_controller, [get_rooms_received/0]).


:- use_module('../routes/routes').
:- use_module('../persistence/base_conhecimento').
:- use_module('../repos/repo').
:- use_module('../services/paths_service').
:- use_module('../services/floorMap_service').
:- use_module(library(http/http_client)).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_json)).
:- use_module(library(http/json)).
:- use_module(library(http/json_convert)).

get_rooms_received :-
  received_rooms(Param1, Param2),
  room(Param1,X),
  room(Param2,Y),
  floor(X,_,B),
  floor(Y,_,D),
  map(_,R),
  floorMap_service:convert_maze(R),
  floorMap_service:cria_grafo(9,8),
  paths_service:caminho_edificios(B,D,LEdCam),
  write('Caminho entre os edificios: '),
  writeln(LEdCam),
  paths_service:melhor_caminho_pisos(X,Y,LLigMelhor),
  write('Caminho entre os pisos: '),
  writeln(LLigMelhor),
  execute_operations(LLigMelhor),
  retract(received_rooms(Param1, Param2)).



execute_operations(Operations) :-
    execute_operations(Operations, _).

execute_operations([], LastOperation) :-
    execute_last_operation(LastOperation).

execute_operations([Operation | Operations], _) :-
    execute_operation(Operation),
    execute_operations(Operations, Operation).

execute_operation(elev(_, _)) :-
    floorMap_service:better_dfs(cel(4,3), cel(9,4), Caminho),
    writeln(Caminho).

execute_operation(cor(_, _)) :-
    floorMap_service:better_dfs(cel(9,4), cel(1,4), Caminho),
    writeln(Caminho).

execute_last_operation(cor(_, _)) :-
    floorMap_service:better_dfs(cel(1,4), cel(4,3), Caminho),
    writeln(Caminho).

execute_last_operation(elev(_, _)) :-
    floorMap_service:better_dfs(cel(9,4), cel(4,3), Caminho),
    writeln(Caminho).


