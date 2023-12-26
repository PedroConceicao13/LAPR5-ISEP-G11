% Define o modulo
:- module(main, [bootstrap/0, run_server/0]).

:- use_module('routes/server').
:- use_module('controllers/bc_controller').
:- use_module('persistence/base_conhecimento').
:- use_module('services/paths_service').
:- use_module('services/floorMap_service').
:- use_module('controllers/all_paths_controller').
:- use_module('services/complexity_service').
:- use_module('services/tasks_service').


% Bootstrap
bootstrap :-
    bc_controller:carregar_bc, % Carrega a base de conhecimento,
    paths_service:transform_passage_floor_numbers.



% Main
run_server :-
    server:start(5000),
    bootstrap, !.

% Exemplo de uso:
:- run_server.
