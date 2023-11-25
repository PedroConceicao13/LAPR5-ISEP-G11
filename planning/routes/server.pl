% Define module
:- module(server, [start/1, stop/0]).

:- use_module('../persistence/base_conhecimento').
:- use_module('../controllers/all_paths_controller').
:- use_module(library(http/http_client)).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_dispatch)).
:- use_module(library(http/http_parameters)).

% Iniciar o servidor na porta 5000
start(Port) :- % Começa o servidor com a porta 'Port' - http://localhost:Port
    http_server(http_dispatch, [port(Port)]),
    asserta(port(Port)),
    http_handler(root(rooms), handle_rooms, []).

stop :-
    retract(port(Port)), !,
    http_stop_server(Port,_), !.


handle_rooms(Request) :-
    http_parameters(Request, [param1(Param1, []), param2(Param2, [])]), % Extract parameters from the request
    assertz(received_rooms(Param1, Param2)), % Save the parameters in the database,
    format('Content-type: text/plain~n~n'), % Set the response header
    get_rooms_received. % Call the controller
