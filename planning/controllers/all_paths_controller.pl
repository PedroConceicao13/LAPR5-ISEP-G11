:-module(all_paths_controller, [get_rooms_received/3]).


:- use_module('../routes/routes').
:- use_module('../persistence/base_conhecimento').
:- use_module('../repos/repo').
:- use_module('../services/paths_service').
:- use_module('../services/floorMap_service').
:- use_module('../controllers/bc_controller').
:- use_module(library(http/http_client)).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_json)).
:- use_module(library(http/json)).
:- use_module(library(http/json_convert)).

get_rooms_received(Param1,Param2, Response) :-
  main:bootstrap,
  paths_service:generate_liga_facts,
  paths_service:generate_pisos,
  atom_string(Origin, Param1),
  atom_string(End, Param2),
  room(Origin,X),
  room(End,Y),
  floor(X,_,B),
  floor(Y,_,D),
  map(_,R),
  floorMap_service:convert_maze(R),
  floorMap_service:cria_grafo(23,11),
  floorMap_service:transform_node,
  paths_service:caminho_edificios(B,D,LEdCam),
  paths_service:melhor_caminho_pisos(X,Y,LLigMelhor),
  execute_operations(LLigMelhor, Paths),
  format_response(Paths,LEdCam,LLigMelhor,Response),
  retractall(liga(_, _)),
  retractall(pisos(_, _)),
  retractall(m(_, _, _)),
  retractall(ligacel(_, _)),
  retractall(passage2(_, _, _, _)),
  retractall(node(_, _)),
  retractall(edge(_, _, _)), !.



execute_operations(Operations, Caminhos) :-
    execute_operations_helper(Operations, cel(7,7), Caminhos).

execute_operations_helper([], CurrentCell, [Caminho]) :-
    floorMap_service:aStar(CurrentCell, cel(7,7), Caminho, _).
execute_operations_helper([Operation | Operations], CurrentCell, [Caminho|Caminhos]) :-
    execute_operation(Operation, CurrentCell, NewCell, Caminho),
    execute_operations_helper(Operations, NewCell, Caminhos).

execute_operation(elev(_, _), CurrentCell, NewCell, Caminho) :-
    NewCell = cel(8,10),
    floorMap_service:aStar(CurrentCell, NewCell, Caminho, _).
execute_operation(cor(_, _), CurrentCell, NewCell, Caminho) :-
    (CurrentCell = cel(7,7) -> NewCell = cel(9,2);
     CurrentCell = cel(9,2) -> NewCell = cel(8,4);
     CurrentCell = cel(8,4) -> NewCell = cel(9,2);
     CurrentCell = cel(8,10) -> NewCell = cel(9,2)),
    floorMap_service:aStar(CurrentCell, NewCell, Caminho, _).



format_response(ResultPath, PathBuilding, PathFloors, Response) :-
    % Cria o termo JSON com os campos especificados
    term_to_string(ResultPath, ResultPathString),
    term_to_string(PathBuilding, PathBuildingString),
    term_to_string(PathFloors, PathFloorsString),
    Response = json{
    path:ResultPathString,
    building:PathBuildingString,
    floor:PathFloorsString
    }.

result_path_to_string(ResultPath, ResultString) :-
        atomic_list_concat(ResultPath, ',', ResultString).

term_to_string(Term, String) :-
    with_output_to(string(String), write_term(Term, [quoted(true)])).
