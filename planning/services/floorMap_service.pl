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
