:- module(cs,[cria_matriz/0] ).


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
	cria_matriz_0(NCol,NLin),cria_grafo(NCol,NLin),retract(nlin(_)).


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
