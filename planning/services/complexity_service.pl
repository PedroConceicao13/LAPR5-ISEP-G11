:- module(cs,[cria_matriz/0,cria_grafo2/2] ).


:-dynamic edge/3.
:-dynamic ligacel/2.
:-dynamic m/3.
:-dynamic nlin/1.
:-dynamic melhor_sol_dfs/2.

%linha 1:1,1,1,1,1,1,1,1
%linha 2:0,0,0,0,0,0,0,1
%linha 3:0,0,0,0,0,0,0,1
%linha 4:0,0,0,0,0,0,0,1
%linha 5:1,1,1,1,0,0,0,1
%linha 6:1,1,1,1,0,0,0,1
%linha 7:1,1,1,1,0,0,0,1
%coluna :1,2,3,4,5,6,7,8
%
%
cria_matriz:-
	retractall(m(_,_,_)),
	retractall(ligacel(_,_)),
	write('Numero de Colunas: '),read(NCol),nl,
	write('Numero de Linhas: '),read(NLin),nl,asserta(nlin(NLin)),
	cria_matriz_0(NCol,NLin),cria_grafo2(NCol,NLin),retract(nlin(_)).


cria_matriz_0(1,1):-!,asserta(m(1,1,0)).
cria_matriz_0(NCol,1):-!,asserta(m(NCol,1,0)),NCol1 is NCol-1,nlin(NLin),cria_matriz_0(NCol1,NLin).
cria_matriz_0(NCol,NLin):-asserta(m(NCol,NLin,0)),NLin1 is NLin-1,cria_matriz_0(NCol,NLin1).

cria_grafo2(_,0):-!.
cria_grafo2(Col,Lin):-cria_grafo_lin2(Col,Lin),Lin1 is Lin-1,cria_grafo2(Col,Lin1).


cria_grafo_lin2(0,_):-!.
cria_grafo_lin2(Col,Lin):-m(Col,Lin,0),!,ColS is Col+1, ColA is Col-1, LinS is Lin+1,LinA is Lin-1,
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
    cria_grafo_lin2(Col1,Lin).
cria_grafo_lin2(Col,Lin):-Col1 is Col-1,cria_grafo_lin2(Col1,Lin).


better_dfs(Orig,Dest,Cam):-all_dfs(Orig,Dest,LCam), shortlist(LCam,Cam,_).


better_dfs1(Orig,Dest,LCaminho_minlig):-
		get_time(Ti),
		(better_dfs11(Orig,Dest);true),
		retract(melhor_sol_dfs(LCaminho_minlig,_)),
		get_time(Tf),
		T is Tf-Ti,
		write('Tempo de geracao da solucao:'),write(T),nl.

better_dfs11(Orig,Dest):-
		asserta(melhor_sol_dfs(_,10000)),
		dfs(Orig,Dest,LCaminho),
		atualiza_melhor_dfs(LCaminho),
		fail.

atualiza_melhor_dfs(LCaminho):-
		melhor_sol_dfs(_,N),
		length(LCaminho,C),
		C<N,retract(melhor_sol_dfs(_,_)),
		asserta(melhor_sol_dfs(LCaminho,C)).




shortlist([L],L,N):-!,length(L,N).
shortlist([L|LL],Lm,Nm):-shortlist(LL,Lm1,Nm1),
				length(L,NL),
			((NL<Nm1,!,Lm=L,Nm is NL);(Lm=Lm1,Nm is Nm1)).

aStar(Orig,Dest,Cam,Custo):-
    get_time(Ti),
    aStar2(Dest,[(_,0,[Orig])],Cam,Custo),
    get_time(Tf),
    T is Tf-Ti,
    write('Tempo de geracao da solucao:'),write(T),nl.

aStar2(Dest,[(_,Custo,[Dest|T])|_],Cam,Custo):-
	reverse([Dest|T],Cam).

aStar2(Dest,[(_,Ca,LA)|Outros],Cam,Custo):-
	LA=[Act|_],
	findall((CEX,CaX,[X|LA]),
		(Dest\==Act,(cs:edge(Act,X,CustoX);cs:edge(Act,X,CustoX)),\+ member(X,LA),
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
