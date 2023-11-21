% Define o modulo
:- module(main, [bootstrap/0, run_server/0]).

:- use_module('routes/server').
:- use_module('controllers/bc_controller').

% Bootstrap
bootstrap :-
    bc_controller:carregar_bc. % Carrega a base de conhecimento.

% Main
run_server :-
    server:start(5000),
    bootstrap, !.

% Exemplo de uso:
:- run_server.
