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
  paths_service:caminho_edificios(B,D,LEdCam),
  paths_service:melhor_caminho_pisos(X,Y,LLigMelhor),
  execute_operations(LLigMelhor,Origin,End, Paths),
  format_response(Paths,LEdCam,LLigMelhor,Response),
  retractall(liga(_, _)),
  retractall(pisos(_, _)),
  retractall(passage2(_, _, _, _)), !.


  execute_operations(Operations, Origin, End, Caminhos) :-
      room(Origin,Y),
      map(Y,_,_,B,_),
      assert_rooms_position(B),
      rooms_position(Origin,X,Z),
      execute_operations_helper(Operations, cel(X,Z) ,Origin, End, Caminhos).

  execute_operations_helper([],CurrentCell, _ ,End, [Caminho]) :-
      retract_after_call,
      room(End,Y),
      map(Y,R,_,B,_),
      floorMap_service:convert_maze(R),
      floorMap_service:transform_m,
      floorMap_service:transform_m7,
      matrix_dimensions(R, NumRows, NumColumns),
      floorMap_service:cria_grafo(NumColumns,NumRows),
      floorMap_service:transform_node,
      assert_rooms_position(B),
      rooms_position(End,X,Z),
      floorMap_service:aStar(CurrentCell, cel(X,Z), Caminho,_),
      retract_after_call.


  execute_operations_helper([Operation | Operations], CurrentCell, Origin, End, [Caminho|Caminhos]) :-
      execute_operation(Operation, CurrentCell, NewCell , Caminho),
     execute_operations_helper(Operations, NewCell ,Origin,End, Caminhos).


  execute_operation(elev(X,Y), CurrentCell, NewCell, Caminho) :-
      retract_after_call,
      map(X,R,_,_,P),
      floorMap_service:convert_maze(R),
      floorMap_service:transform_m,
      floorMap_service:transform_m7,
      matrix_dimensions(R, NumRows, NumColumns),
      floorMap_service:cria_grafo(NumColumns,NumRows),
      floorMap_service:transform_node,
      assert_elevators_position(P),
      lifts_position(L,H),
      floorMap_service:aStar(CurrentCell, cel(L,H) , Caminho, _),
      retract_after_call,
      map(Y,R,_,_,S),
      assert_elevators_position(S),
      lifts_position(N,T),
      NewCell = cel(N,T).


  execute_operation(cor(X,Y), CurrentCell,NewCell, Caminho) :-
      retract_after_call,
      map(X,R,B,_,_),
      floorMap_service:convert_maze(R),
      floorMap_service:transform_m,
      floorMap_service:transform_m7,
      matrix_dimensions(R, NumRows, NumColumns),
      floorMap_service:cria_grafo(NumColumns,NumRows),
      floorMap_service:transform_node,
      assert_passages_position(B),
      passages_position(Y,L,H),
      floorMap_service:aStar(CurrentCell, cel(L,H) , Caminho,_),
      retract_after_call,
      map(Y,_,Z,_,_),
      assert_passages_position(Z),
      passages_position(X,O,K),
      NewCell = cel(O,K).




matrix_dimensions(Matrix, NumRows, NumColumns) :-
    % Check if the matrix is non-empty
    nonvar(Matrix),
    Matrix \= [],

    % Get the first row to determine the number of columns
    Matrix = [FirstRow | _],
    length(FirstRow, NumColumns),

    % Calculate the number of rows
    length(Matrix, NumRows).


retract_after_call :-
      retractall(m(_, _, _)),
      retractall(ligacel(_, _)),
      retractall(node(_, _)),
      retractall(edge(_, _, _)),
      retractall(rooms_position(_, _, _)),
      retractall(elevators_position(_, _, _)),
      retractall(lifts_position(_, _)),
      retractall(passages_position(_, _, _)).


assert_rooms_position([]).

assert_rooms_position([json([roomId=RoomId,position=[X, Y],_]) | Rest]) :-
    X1 is X + 1,
    Y1 is Y + 1,
    assertz(rooms_position(RoomId, Y1, X1)),
    assert_rooms_position(Rest).

assert_passages_position([]).

assert_passages_position([json([passageId=PassageId,position=[X, Y]]) | Rest]) :-
    X1 is X + 1,
    Y1 is Y + 1,
    assertz(passages_position(PassageId, Y1, X1)),
    assert_passages_position(Rest).

assert_elevators_position([]).

assert_elevators_position([X, Y]) :-
    X1 is X + 1,
    Y1 is Y + 1,
    assertz(lifts_position(Y1, X1)).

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

