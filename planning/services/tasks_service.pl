% Definir modulo
:- module(tasks_service,[calculate_task_distances/0] ).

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
    get_time(Ti),
    findall(task(Id, Initial, Final), task(Id, Initial, Final), Tasks),
    calculate_task_distances(Tasks),
    get_time(Tf),
    T is Tf-Ti,
    write('Tempo de geracao da solucao total:'),write(T),nl.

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
        get_time(Ti),
        paths_service:generate_liga_facts,
        paths_service:generate_pisos,
        room(Final1, X),
        room(Initial2, Y),
        write(Final1), write(Initial2), nl,
        paths_service:melhor_caminho_pisos(X, Y, LLigMelhor),
        floorMap_service:execute_operations(LLigMelhor, Final1, Initial2, _, Distance),
        retractall(liga(_, _)),
        retractall(pisos(_, _)),
        get_time(Tf),
        T is Tf-Ti,
        write('Tempo de geracao da solucao:'),write(T),nl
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

