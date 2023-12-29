% Definir modulo
:- module(floorMap_service,[cria_grafo/2,convert_maze/1] ).

:- use_module('../routes/routes').
:- use_module('../persistence/base_conhecimento').
:- use_module('../repos/repo').
:- use_module(library(http/http_client)).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_json)).
:- use_module(library(http/json)).
:- use_module(library(http/json_convert)).


get_positions(From, To) :-
    position_room(FromX, FromY),
    position_lift(ToC, ToV),
    From = cel(FromX, FromY),
    To = cel(ToC, ToV).


cria_grafo(_,0):-!.
cria_grafo(Col,Lin):-cria_grafo_lin(Col,Lin),Lin1 is Lin-1,cria_grafo(Col,Lin1).


cria_grafo_lin(0,_):-!.
cria_grafo_lin(Col,Lin):-m(Col,Lin,0),!,ColS is Col+1, ColA is Col-1, LinS is Lin+1,LinA is Lin-1,
        ((m(ColS,Lin,0),assertz(ligacel(cel(Col,Lin),cel(ColS,Lin)));true)),
        ((m(ColS,Lin,0),assertz(edge(cel(Col,Lin),cel(ColS,Lin),1));true)),
        ((m(ColA,Lin,0),assertz(ligacel(cel(Col,Lin),cel(ColA,Lin)));true)),
        ((m(ColA,Lin,0),assertz(edge(cel(Col,Lin),cel(ColA,Lin),1));true)),
        ((m(Col,LinS,0),assertz(ligacel(cel(Col,Lin),cel(Col,LinS)));true)),
        ((m(Col,LinS,0),assertz(edge(cel(Col,Lin),cel(Col,LinS),1));true)),
        ((m(Col,LinA,0),assertz(ligacel(cel(Col,Lin),cel(Col,LinA)));true)),
        ((m(Col,LinA,0),assertz(edge(cel(Col,Lin),cel(Col,LinA),1));true)),
        %diagonais
        ((m(ColS,LinS,0),assertz(ligacel(cel(Col,Lin),cel(ColS,LinS)));true)),
        ((m(ColS,LinS,0),assertz(edge(cel(Col,Lin),cel(ColS,LinS),1.4));true)),
        ((m(ColA,LinA,0),assertz(ligacel(cel(Col,Lin),cel(ColA,LinA)));true)),
        ((m(ColA,LinA,0),assertz(edge(cel(Col,Lin),cel(ColA,LinA),1.4));true)),
        ((m(ColS,LinA,0),assertz(ligacel(cel(Col,Lin),cel(ColS,LinA)));true)),
        ((m(ColS,LinA,0),assertz(edge(cel(Col,Lin),cel(ColS,LinA),1.4));true)),
        ((m(ColA,LinS,0),assertz(ligacel(cel(Col,Lin),cel(ColA,LinS)));true)),
        ((m(ColA,LinS,0),assertz(edge(cel(Col,Lin),cel(ColA,LinS),1.4));true)),
    Col1 is Col-1,
    cria_grafo_lin(Col1,Lin).
cria_grafo_lin(Col,Lin):-Col1 is Col-1,cria_grafo_lin(Col1,Lin).


dfs(Orig,Dest,Cam):-
	dfs2(Orig,Dest,[Orig],Cam).

dfs2(Dest,Dest,LA,Cam):-
	reverse(LA,Cam).

dfs2(Act,Dest,LA,Cam):-
	ligacel(Act,X),
        \+ member(X,LA),
	dfs2(X,Dest,[X|LA],Cam).


all_dfs(Orig,Dest,LCam):-findall(Cam,dfs(Orig,Dest,Cam),LCam).


better_dfs(Orig,Dest,Cam):-all_dfs(Orig,Dest,LCam), shortlist(LCam,Cam,_).


shortlist([L],L,N):-!,length(L,N).
shortlist([L|LL],Lm,Nm):-shortlist(LL,Lm1,Nm1),
				length(L,NL),
			((NL<Nm1,!,Lm=L,Nm is NL);(Lm=Lm1,Nm is Nm1)).


bfs(Orig,Dest,Cam):-bfs2(Dest,[[Orig]],Cam).

bfs2(Dest,[[Dest|T]|_],Cam):-
	reverse([Dest|T],Cam).

bfs2(Dest,[LA|Outros],Cam):-
	LA=[Act|_],
	findall([X|LA],
		(Dest\==Act,ligacel(Act,X),\+ member(X,LA)),
		Novos),
	append(Outros,Novos,Todos),
	bfs2(Dest,Todos,Cam).

  convert_maze(Maze) :-
      convert_rows(Maze, 1).

  % Base case: no more rows to convert
  convert_rows([], _).

  % Recursive case: convert the current row and then the rest
  convert_rows([Row|Rows], RowNum) :-
      convert_cols(Row, RowNum, 1),
      NextRowNum is RowNum + 1,
      convert_rows(Rows, NextRowNum).

  % Base case: no more columns to convert in the current row
  convert_cols([], _, _).

  % Recursive case: convert the current cell and then the rest
  convert_cols([Cell|Cells], RowNum, ColNum) :-
      assertz(m(ColNum, RowNum, Cell)),
      NextColNum is ColNum + 1,
      convert_cols(Cells, RowNum, NextColNum).


aStar(Orig,Dest,Cam,Custo):-
    aStar2(Dest,[(_,0,[Orig])],Cam,Custo).

aStar2(Dest,[(_,Custo,[Dest|T])|_],Cam,Custo):-
	reverse([Dest|T],Cam).

aStar2(Dest,[(_,Ca,LA)|Outros],Cam,Custo):-
	LA=[Act|_],
	findall((CEX,CaX,[X|LA]),
		(Dest\==Act,(edge(Act,X,CustoX);edge(Act,X,CustoX)),\+ member(X,LA),
		CaX is CustoX + Ca, estimativa(X,Dest,EstX),
		CEX is CaX +EstX),Novos),
	append(Outros,Novos,Todos),
	sort(Todos,TodosOrd),
	aStar2(Dest,TodosOrd,Cam,Custo).

estimativa(Nodo1,Nodo2,Estimativa):-
	node(Nodo1,X1,Y1),
	node(Nodo2,X2,Y2),
	Estimativa is sqrt((X1-X2)^2+(Y1-Y2)^2).



	transform_node :-
      findall(m(X,Y,Z), m(X,Y,Z), Ms),
      transform_list(Ms).

  transform_list([]).
  transform_list([m(X,Y,_)|Ms]) :-
      assertz(node(cel(X,Y),X,Y)),
      transform_list(Ms).

     % Predicate to transform m/3 facts with Z = 5 to Z = 0
     transform_m :-
         findall(m(X, Y, Z), (m(X, Y, Z), Z = 5), Facts),
         transform_facts(Facts).

     % Base case: No more facts to transform
     transform_facts([]).

     % Recursive case: Transform the first fact and continue with the rest
     transform_facts([m(X, Y, 5) | Rest]) :-
         retract(m(X, Y, 5)),
         assertz(m(X, Y, 0)),
         transform_facts(Rest).

     % Recursive case: Skip facts that don't match the transformation condition
     transform_facts([NotMatching | Rest]) :-
         NotMatching \= m(_, _, 5),
         transform_facts(Rest).

          % Predicate to transform m/3 facts with Z = 7 to Z = 0
          transform_m7 :-
              findall(m(X, Y, Z), (m(X, Y, Z), Z = 7), Facts),
              transform_facts7(Facts).

          % Base case: No more facts to transform
          transform_facts7([]).

          % Recursive case: Transform the first fact and continue with the rest
          transform_facts7([m(X, Y, 7) | Rest]) :-
              retract(m(X, Y, 7)),
              assertz(m(X, Y, 0)),
              transform_facts7(Rest).

          % Recursive case: Skip facts that don't match the transformation condition
          transform_facts7([NotMatching | Rest]) :-
              NotMatching \= m(_, _, 7),
              transform_facts7(Rest).

          % Predicate to transform m/3 facts with Z = 6 to Z = 0
          transform_m6 :-
              findall(m(X, Y, Z), (m(X, Y, Z), Z = 6), Facts),
              transform_facts6(Facts).

          % Base case: No more facts to transform
          transform_facts6([]).

          % Recursive case: Transform the first fact and continue with the rest
          transform_facts6([m(X, Y, 6) | Rest]) :-
              retract(m(X, Y, 6)),
              assertz(m(X, Y, 0)),
              transform_facts6(Rest).

          % Recursive case: Skip facts that don't match the transformation condition
          transform_facts6([NotMatching | Rest]) :-
              NotMatching \= m(_, _, 6),
              transform_facts6(Rest).

          % Predicate to transform m/3 facts with Z = 4 to Z = 0
          transform_m4 :-
              findall(m(X, Y, Z), (m(X, Y, Z), Z = 4), Facts),
              transform_facts4(Facts).

          % Base case: No more facts to transform
          transform_facts4([]).

          % Recursive case: Transform the first fact and continue with the rest
          transform_facts4([m(X, Y, 4) | Rest]) :-
              retract(m(X, Y, 4)),
              assertz(m(X, Y, 0)),
              transform_facts4(Rest).

          % Recursive case: Skip facts that don't match the transformation condition
          transform_facts4([NotMatching | Rest]) :-
              NotMatching \= m(_, _, 4),
              transform_facts4(Rest).

          % Predicate to transform m/3 facts with Z = 10 to Z = 0
          transform_m10 :-
              findall(m(X, Y, Z), (m(X, Y, Z), Z = 10), Facts),
              transform_facts10(Facts).

          % Base case: No more facts to transform
          transform_facts10([]).

          % Recursive case: Transform the first fact and continue with the rest
          transform_facts10([m(X, Y, 10) | Rest]) :-
              retract(m(X, Y, 10)),
              assertz(m(X, Y, 0)),
              transform_facts10(Rest).

          % Recursive case: Skip facts that don't match the transformation condition
          transform_facts10([NotMatching | Rest]) :-
              NotMatching \= m(_, _, 10),
              transform_facts10(Rest).

          % Predicate to transform m/3 facts with Z = 11 to Z = 0
          transform_m11 :-
              findall(m(X, Y, Z), (m(X, Y, Z), Z = 11), Facts),
              transform_facts11(Facts).

          % Base case: No more facts to transform
          transform_facts11([]).

          % Recursive case: Transform the first fact and continue with the rest
          transform_facts11([m(X, Y, 11) | Rest]) :-
              retract(m(X, Y, 11)),
              assertz(m(X, Y, 0)),
              transform_facts11(Rest).

          % Recursive case: Skip facts that don't match the transformation condition
          transform_facts11([NotMatching | Rest]) :-
              NotMatching \= m(_, _, 11),
              transform_facts11(Rest).



execute_operations(Operations, Origin, End, Caminhos, TotalCost) :-
    room(Origin,Y),
    map(Y,_,_,B,_),
    assert_rooms_position(B),
    rooms_position(Origin,X,Z),
    execute_operations_helper(Operations, cel(X,Z) ,Origin, End, Caminhos, TotalCost).


execute_operations_helper([],CurrentCell, _ ,End, [Caminho], Cost) :-
    retract_after_call,
    room(End,Y),
    map(Y,R,_,B,_),
    convert_maze(R),
    transform_m,
    transform_m7,
    transform_m4,
    transform_m6,
    transform_m10,
    transform_m11,
    matrix_dimensions(R, NumRows, NumColumns),
    cria_grafo(NumColumns,NumRows),
    transform_node,
    assert_rooms_position(B),
    rooms_position(End,X,Z),
    aStar(CurrentCell, cel(X,Z), Caminho, Cost),
    retract_after_call.

execute_operations_helper([Operation | Operations], CurrentCell, Origin, End, [Caminho|Caminhos], TotalCost) :-
    execute_operation(Operation, CurrentCell, NewCell , Caminho, Cost),
    execute_operations_helper(Operations, NewCell ,Origin,End, Caminhos, RemainingCost),
    TotalCost is Cost + RemainingCost.

execute_operation(elev(X,Y), CurrentCell, NewCell, Caminho, Cost) :-
    retract_after_call,
    map(X,R,_,_,P),
    convert_maze(R),
    transform_m,
    transform_m7,
    transform_m4,
    transform_m6,
    transform_m10,
    transform_m11,
    matrix_dimensions(R, NumRows, NumColumns),
    cria_grafo(NumColumns,NumRows),
    transform_node,
    assert_elevators_position(P),
    lifts_position(L,H),
    aStar(CurrentCell, cel(L,H) , Caminho, Cost1),
    retract_after_call,
    map(Y,_,_,_,S),
    assert_elevators_position(S),
    lifts_position(N,T),
    NewCell = cel(N,T),
    Cost is Cost1 + 30.

execute_operation(cor(X,Y), CurrentCell,NewCell, Caminho, Cost) :-
    retract_after_call,
    map(X,R,B,_,_),
    convert_maze(R),
    transform_m,
    transform_m7,
    transform_m4,
    transform_m6,
    transform_m10,
    transform_m11,
    matrix_dimensions(R, NumRows, NumColumns),
    cria_grafo(NumColumns,NumRows),
    transform_node,
    assert_passages_position(B),
    passages_position(Y,L,H),
    aStar(CurrentCell, cel(L,H) , Caminho, Cost1),
    retract_after_call,
    map(Y,_,Z,_,_),
    assert_passages_position(Z),
    passages_position(X,O,K),
    NewCell = cel(O,K),
    Cost is Cost1 + 5.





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
