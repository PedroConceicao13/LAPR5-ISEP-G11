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
  map(_,R,_,_,_),
  floorMap_service:convert_maze(R),
  floorMap_service:cria_grafo(13,21),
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
    execute_operations_helper(Operations, cel(5,10), Caminhos).

execute_operations_helper([], CurrentCell, [Caminho]) :-
    floorMap_service:aStar(CurrentCell, cel(5,10), Caminho, _).
execute_operations_helper([Operation | Operations], CurrentCell, [Caminho|Caminhos]) :-
    execute_operation(Operation, CurrentCell, NewCell, Caminho),
    execute_operations_helper(Operations, NewCell, Caminhos).

execute_operation(elev(_, _), CurrentCell, NewCell, Caminho) :-
    NewCell = cel(9,10),
    floorMap_service:aStar(CurrentCell, NewCell, Caminho, _).
execute_operation(cor(_, _), CurrentCell, NewCell, Caminho) :-
    (CurrentCell = cel(5,10) -> NewCell = cel(6,13);
     CurrentCell = cel(6,13) -> NewCell = cel(6,16);
     CurrentCell = cel(6,16) -> NewCell = cel(6,13);
     CurrentCell = cel(9,10) -> NewCell = cel(6,13)),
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



%get_rooms_received_new(Param1,Param2, Response) :-
%  main:bootstrap,
%  paths_service:generate_liga_facts,
%  paths_service:generate_pisos,
%  atom_string(Origin, Param1),
 % atom_string(End, Param2),
 % room(Origin,X),
 % room(End,Y),
 % floor(X,_,B),
 % floor(Y,_,D),
 % paths_service:caminho_edificios(B,D,LEdCam),
 % paths_service:melhor_caminho_pisos(X,Y,LLigMelhor),
 % map(_,R,_,_,_),
 % floorMap_service:convert_maze(R),
 % floorMap_service:transform_m,
 % floorMap_service:cria_grafo(23,11),
%  floorMap_service:transform_node,
 % execute_operations(LLigMelhor,Origin,End, Paths),
 % format_response(Paths,LEdCam,LLigMelhor,Response),
 % retractall(liga(_, _)),
 % retractall(pisos(_, _)),
%  retractall(m(_, _, _)),
%  retractall(ligacel(_, _)),
%  retractall(passage2(_, _, _, _)),
%  retractall(node(_, _)),
%  retractall(edge(_, _, _)), !.


%  execute_operations(Operations, Origin, End, Caminhos) :-
 %     room(Origin,Y),
 %     map(Y,_,_,_,_),
%      % usando o S é preciso transformar esses rooms que estão em json em factos de room_position
 %     rooms_position(Origin,X,Z),
%      execute_operations_helper(Operations, cel(X,Z) ,Origin, End, Caminhos).

 % execute_operations_helper([],CurrentCell, _ ,End, [Caminho]) :-
 %     room(End,Y),
 %     map(Y,R,_,_,_),
 %     floorMap_service:convert_maze(R),
%      floorMap_service:transform_m,
 %     matrix_dimensions(R, NumRows, NumColumns),
%      floorMap_service:cria_grafo(NumColumns,NumRows),
%      floorMap_service:transform_node,
%      rooms_position(End,X,Z),
 %     floorMap_service:aStar(CurrentCell, cel(X,Z), Caminho, _),
 %     retract_after_call.


 % execute_operations_helper([Operation | Operations], CurrentCell, Origin, End, [Caminho|Caminhos]) :-
 %     execute_operation(Operation, CurrentCell, Caminho),
 %     execute_operations_helper(Operations, CurrentCell ,Origin,End, Caminhos).


 % execute_operation(elev(X,Y), CurrentCell, Caminho) :-
 %     map(X,R,_,_,_),
 %     floorMap_service:convert_maze(R),
 %     floorMap_service:transform_m,
 %     matrix_dimensions(R, NumRows, NumColumns),
%      floorMap_service:cria_grafo(NumColumns,NumRows),
 %     floorMap_service:transform_node,
 %     elevators_position(L,H),
 %     floorMap_service:aStar(CurrentCell, cel(L,H) , Caminho, _),
 %     retract_after_call,
 %     map(Y,R,_,_,_),
 %     % metodo de converter elevadores
 %     elevators_position(L,H),
 %     CurrentCell = cel(L,H).


 % execute_operation(cor(X,Y ), CurrentCell, Caminho) :-
 %     map(X,R,_,_,_),
 %     floorMap_service:convert_maze(R),
 %     floorMap_service:transform_m,
%      matrix_dimensions(R, NumRows, NumColumns),
 %     floorMap_service:cria_grafo(NumColumns,NumRows),
 %     floorMap_service:transform_node,
 %     rooms_position(X,L,H),
 %     floorMap_service:aStar(CurrentCell, cel(L,H) , Caminho, _),
 %     retract_after_call,
 %     map(Y,R,_,_,_),
 %     % metodo de converter corredores
 %     passages_position(X,L,H),
 %     CurrentCell = cel(L,H).




%matrix_dimensions(Matrix, NumRows, NumColumns) :-
%    % Check if the matrix is non-empty
%    nonvar(Matrix),
%    Matrix \= [],

%    % Get the first row to determine the number of columns
%    Matrix = [FirstRow | _],
%    length(FirstRow, NumColumns),

%    % Calculate the number of rows
%    length(Matrix, NumRows).


%retract_after_call :-
%      retractall(m(_, _, _)),
%      retractall(ligacel(_, _)),
 %     retractall(node(_, _)),
 %     retractall(edge(_, _, _)),
 %     retractall(rooms_position(_, _, _)),
%      retractall(elevators_position(_, _, _)),
 %     retractall(lifts_position(_, _)).


%assert_rooms_position([]).

%assert_rooms_position([json([roomId=RoomId,position=[X, Y],_]) | Rest]) :-
 %   assertz(rooms_position(RoomId, X, Y)),
 %   assert_rooms_position(Rest).

