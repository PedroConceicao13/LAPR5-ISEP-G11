% Definir modulo
:- module(tasks_service,[calculate_task_distances/0]).

:- use_module('../routes/routes').
:- use_module('../persistence/base_conhecimento').
:- use_module('../repos/repo').
:- use_module(library(http/http_client)).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_json)).
:- use_module(library(http/json)).
:- use_module(library(http/json_convert)).


% Calculate task distances for all combinations of tasks
calculate_task_distances :-
    %get_time(Ti),
    findall(task(Id, Initial, Final), task(Id, Initial, Final), Tasks),
    calculate_task_distances(Tasks).
    %get_time(Tf),
    %T is Tf-Ti,
    %write('Tempo de geracao da solucao total:'),write(T),nl.

calculate_task_distances([Task|Tasks]) :-
    calculate_task_distance(Task, Tasks),
    calculate_task_distances(Tasks).
calculate_task_distances([]).

calculate_task_distance(Task1, Tasks) :-
    forall(member(Task2, Tasks), assert_task_distance(Task1, Task2)).

assert_task_distance(task(Id1, Initial1, Final1), task(Id2, Initial2, Final2)) :-
    call_task_distance(Final1,Initial2, Distance),
    call_task_distance(Final2,Initial1, Distance2),
    assertz(task_distance(Id1, Id2, Distance)),
    assertz(task_distance(Id2, Id1, Distance2)).



call_task_distance(Final1, Initial2, Distance) :-
    (Final1 == Initial2 ->
        Distance = 0, !
    ;
        %get_time(Ti),
        paths_service:generate_liga_facts,
        paths_service:generate_pisos,
        room(Final1, X),
        room(Initial2, Y),
        %write(Final1), write(Initial2), nl,
        paths_service:melhor_caminho_pisos(X, Y, LLigMelhor),
        floorMap_service:execute_operations(LLigMelhor, Final1, Initial2, _, Distance),
        retractall(liga(_, _)),
        retractall(pisos(_, _))
        %get_time(Tf),
        %T is Tf-Ti,
        %write('Tempo de geracao da solucao:'),write(T),nl
    ).



get_list_of_task_distances(BestPermutation,MinDistance) :-
    findall(Id1, task(Id1,_, _), TaskDistances),
    todas_permutacoes(TaskDistances, TaskDistancesPermutations),
    best_permutation(TaskDistancesPermutations, BestPermutation, MinDistance).

% Base case: the permutation of an empty list is an empty list
permutacao([], []).

% Recursive case: remove an element X from the list, permute the rest, and append X at the front
permutacao(L, [X|P]) :-
    apaga1(X, L, L1),
    permutacao(L1, P).

% Helper predicate: remove the first occurrence of an element from a list
apaga1(X, [X|L], L).
apaga1(X, [Y|L], [Y|L1]) :-
    apaga1(X, L, L1).

% Predicate to find all permutations
todas_permutacoes(L, P) :-
    findall(Perm, permutacao(L, Perm), P).



% Calculate the total distance of a list of tasks
total_distance([_], 0).
total_distance([Task1, Task2 | Rest], TotalDistance) :-
    task_distance(Task1, Task2, Distance),
    total_distance([Task2 | Rest], RestDistance),
    TotalDistance is Distance + RestDistance.

% Find the best (minimum distance) permutation
best_permutation(TaskDistances, BestPermutation, MinDistance) :-
    member(Permutation, TaskDistances),
    total_distance(Permutation, Distance),
    not((member(OtherPermutation, TaskDistances),
         total_distance(OtherPermutation, OtherDistance),
         OtherDistance < Distance)),
    BestPermutation = Permutation,
    MinDistance = Distance.


:-dynamic geracoes/1.
:-dynamic populacao/1.
:-dynamic prob_cruzamento/1.
:-dynamic prob_mutacao/1.

% parameteriza��o
inicializa:-
	(retract(geracoes(_));true), asserta(geracoes(15)),
	(retract(populacao(_));true), asserta(populacao(15)),
	(retract(prob_cruzamento(_));true), 	asserta(prob_cruzamento(1)),
	(retract(prob_mutacao(_));true), asserta(prob_mutacao(1)).


gera(Best):-
	inicializa,
	gera_populacao(Pop),
	%write('Pop='),write(Pop),nl,
	avalia_populacao(Pop,PopAv),
	%write('PopAv='),write(PopAv),nl,
	ordena_populacao(PopAv,PopOrd),
	geracoes(NG),
	gera_geracao(0,NG,PopOrd,1000,Better),
	Better = Best*_.

gera_populacao(Pop):-
	populacao(TamPop),
	bc:tarefas(NumT),
	findall(Tarefa,task(Tarefa,_,_),ListaTarefas),
	gera_populacao(TamPop,ListaTarefas,NumT,Pop).

gera_populacao(0,_,_,[]):-!.

gera_populacao(TamPop,ListaTarefas,NumT,[Ind|Resto]):-
	TamPop1 is TamPop-1,
	gera_populacao(TamPop1,ListaTarefas,NumT,Resto),
	gera_individuo(ListaTarefas,NumT,Ind),
	not(member(Ind,Resto)).
gera_populacao(TamPop,ListaTarefas,NumT,L):-
	gera_populacao(TamPop,ListaTarefas,NumT,L).

gera_individuo([G],1,[G]):-!.

gera_individuo(ListaTarefas,NumT,[G|Resto]):-
	NumTemp is NumT + 1, % To use with random
	random(1,NumTemp,N),
	retira(N,ListaTarefas,G,NovaLista),
	NumT1 is NumT-1,
	gera_individuo(NovaLista,NumT1,Resto).

retira(1,[G|Resto],G,Resto).
retira(N,[G1|Resto],G,[G1|Resto1]):-
	N1 is N-1,
	retira(N1,Resto,G,Resto1).

avalia_populacao([],[]).
avalia_populacao([Ind|Resto],[Ind*V|Resto1]):-
	total_distance(Ind,V),
	avalia_populacao(Resto,Resto1).


ordena_populacao(PopAv,PopAvOrd):-
	bsort(PopAv,PopAvOrd).

bsort([X],[X]):-!.
bsort([X|Xs],Ys):-
	bsort(Xs,Zs),
	btroca([X|Zs],Ys).


btroca([X],[X]):-!.

btroca([X*VX,Y*VY|L1],[Y*VY|L2]):-
	VX>VY,!,
	btroca([X*VX|L1],L2).

btroca([X|L1],[X|L2]):-btroca(L1,L2).



gera_geracao(G,G,Pop, MelhorAntigo, Best):-
	%write('Geracao '), write(G), write(':'), nl, write(Pop), nl,
	smallest(Pop,Melhor),
	%write('Melhor: '), write(Melhor), nl,
	Melhor = _List*Number,
	MelhorNumber is Number,
	(MelhorNumber @< MelhorAntigo -> Best = Melhor ; Best = Best ).
	%write('Melhor de todas as geracoes completo: '), write(Best), nl,
	%write('Melhor de todas as geracoes: '), write(BetterList), nl,
	%write('Melhor da geracao: '), write(MelhorNovo), nl.


gera_geracao(N,G,Pop,MelhorAntigo, Best):-
	%write('Geracao '), write(N), write(':'), nl, write(Pop), nl,
	smallest(Pop,Melhor),
	%write('Melhor: '), write(Melhor), nl,
	Melhor = _List*Number,
	MelhorNumber is Number,
	Melhor1 = Melhor,
	random_permutation(Pop,Pop1),
	cruzamento(Pop1,NPop1),
	mutacao(NPop1,NPop),
	avalia_populacao(NPop,NPopAv),
	ordena_populacao(NPopAv,NPopOrd),
	N1 is N+1,
	(MelhorNumber @< MelhorAntigo -> MelhorNovo = MelhorNumber , Best = Melhor ; MelhorNovo = MelhorAntigo),
  (MelhorNovo > 15 ->
        retira_e_adiciona_dois(NPopOrd, Melhor1, Best, NovaLista),
        gera_geracao(N1, G, NovaLista, MelhorNovo, Best);
        Best = Best).


gerar_pontos_cruzamento(P1,P2):-
	gerar_pontos_cruzamento1(P1,P2).

gerar_pontos_cruzamento1(P1,P2):-
	tarefas(N),
	NTemp is N+1,
	random(1,NTemp,P11),
	random(1,NTemp,P21),
	P11\==P21,!,
	((P11<P21,!,P1=P11,P2=P21);(P1=P21,P2=P11)).
gerar_pontos_cruzamento1(P1,P2):-
	gerar_pontos_cruzamento1(P1,P2).


cruzamento([],[]).
cruzamento([Ind*_],[Ind]).
cruzamento([Ind1*_,Ind2*_|Resto],[NInd1,NInd2|Resto1]):-
	gerar_pontos_cruzamento(P1,P2),
	prob_cruzamento(Pcruz),random(0.0,1.0,Pc),
	((Pc =< Pcruz,!,
        cruzar(Ind1,Ind2,P1,P2,NInd1),
	  cruzar(Ind2,Ind1,P1,P2,NInd2))
	;
	(NInd1=Ind1,NInd2=Ind2)),
	cruzamento(Resto,Resto1).

preencheh([],[]).

preencheh([_|R1],[h|R2]):-
	preencheh(R1,R2).


sublista(L1,I1,I2,L):-
	I1 < I2,!,
	sublista1(L1,I1,I2,L).

sublista(L1,I1,I2,L):-
	sublista1(L1,I2,I1,L).

sublista1([X|R1],1,1,[X|H]):-!,
	preencheh(R1,H).

sublista1([X|R1],1,N2,[X|R2]):-!,
	N3 is N2 - 1,
	sublista1(R1,1,N3,R2).

sublista1([_|R1],N1,N2,[h|R2]):-
	N3 is N1 - 1,
	N4 is N2 - 1,
	sublista1(R1,N3,N4,R2).

rotate_right(L,K,L1):-
	tarefas(N),
	T is N - K,
	rr(T,L,L1).

rr(0,L,L):-!.

rr(N,[X|R],R2):-
	N1 is N - 1,
	append(R,[X],R1),
	rr(N1,R1,R2).


elimina([],_,[]):-!.

elimina([X|R1],L,[X|R2]):-
	not(member(X,L)),!,
	elimina(R1,L,R2).

elimina([_|R1],L,R2):-
	elimina(R1,L,R2).

insere([],L,_,L):-!.
insere([X|R],L,N,L2):-
	tarefas(T),
	((N>T,!,N1 is N mod T);N1 = N),
	insere1(X,N1,L,L1),
	N2 is N + 1,
	insere(R,L1,N2,L2).


insere1(X,1,L,[X|L]):-!.
insere1(X,N,[Y|L],[Y|L1]):-
	N1 is N-1,
	insere1(X,N1,L,L1).

cruzar(Ind1,Ind2,P1,P2,NInd11):-
	sublista(Ind1,P1,P2,Sub1),
	tarefas(NumT),
	R is NumT-P2,
	rotate_right(Ind2,R,Ind21),
	elimina(Ind21,Sub1,Sub2),
	P3 is P2 + 1,
	insere(Sub2,Sub1,P3,NInd1),
	eliminah(NInd1,NInd11).


eliminah([],[]).

eliminah([h|R1],R2):-!,
	eliminah(R1,R2).

eliminah([X|R1],[X|R2]):-
	eliminah(R1,R2).

mutacao([],[]).
mutacao([Ind|Rest],[NInd|Rest1]):-
	prob_mutacao(Pmut),
	random(0.0,1.0,Pm),
	((Pm < Pmut,!,mutacao1(Ind,NInd));NInd = Ind),
	mutacao(Rest,Rest1).

mutacao1(Ind,NInd):-
	gerar_pontos_cruzamento(P1,P2),
	mutacao22(Ind,P1,P2,NInd).

mutacao22([G1|Ind],1,P2,[G2|NInd]):-
	!, P21 is P2-1,
	mutacao23(G1,P21,Ind,G2,NInd).
mutacao22([G|Ind],P1,P2,[G|NInd]):-
	P11 is P1-1, P21 is P2-1,
	mutacao22(Ind,P11,P21,NInd).

mutacao23(G1,1,[G2|Ind],G2,[G1|Ind]):-!.
mutacao23(G1,P,[G|Ind],G2,[G|NInd]):-
	P1 is P-1,
	mutacao23(G1,P1,Ind,G2,NInd).

retira_e_adiciona_dois(Lista, Melhor, Best, NovaLista) :-
    random_select(_, Lista, Resto1),
    random_select(_, Resto1, Resto2),
    NovaLista = [Melhor, Best | Resto2].


% Convert the input from the provided format to a list of pairs
convert_input([], []).
convert_input([List*Value | Rest], [[List, Value] | ConvertedRest]) :-
    convert_input(Rest, ConvertedRest).

% Define a new operator
:- op(500, xfy, *).

% Base case: one element left in the list, it is the smallest
smallest([List*Value], List*Value).

% Recursive case: take the first element and the rest of the list
smallest([List1*Value1 | Rest], Smallest) :-
    % find the smallest in the rest of the list
    smallest(Rest, List2*Value2),
    % the smallest is the smaller between the first element and the smallest of the rest
    (Value1 =< Value2 -> Smallest = List1*Value1 ; Smallest = List2*Value2).


format_response(ResultPath, Response) :-
    term_to_string(ResultPath, ResultPathString),
    Response = json{
    tasks:ResultPathString
    }.

    result_path_to_string(ResultPath, ResultString) :-
            atomic_list_concat(ResultPath, ',', ResultString).

    term_to_string(Term, String) :-
        with_output_to(string(String), write_term(Term, [quoted(true)])).













