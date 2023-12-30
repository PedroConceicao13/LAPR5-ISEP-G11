% Define module
:- module(server, [start/1, stop/0]).

:- use_module('../persistence/base_conhecimento').
:- use_module('../controllers/all_paths_controller').
:- use_module('../controllers/tasks_controller').
:- use_module(library(http/http_client)).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_dispatch)).
:- use_module(library(http/http_parameters)).
:- use_module(library(http/http_header)).
:- use_module(library(http/http_json)).
:- use_module(library(http/http_cors)).


:- http_handler('/rooms', handle_rooms, []).
handle_rooms(Request) :-
    http_parameters(Request, [param1(Param1, [string]), param2(Param2, [string])]), % Extract parameters from the request
    get_rooms_received(Param1, Param2, Response), % Call the controller
    cors_enable(Request, [methods([get]), headers([content_type])]),
    format('Access-Control-Allow-Origin: *\r\n'),
    format('Content-type: application/json\r\n\r\n'),
    reply_json(Response).

:- http_handler('/tasks', handle_tasks, []).
handle_tasks(Request) :-
    tasks_controller:get_tasks_ordered_all_cases(Response), % Call the controller
    cors_enable(Request, [methods([get]), headers([content_type])]),
    format('Access-Control-Allow-Origin: *\r\n'),
    format('Content-type: application/json\r\n\r\n'),
    reply_json(Response).

:- http_handler('/tasks/genetic', handle_tasks_genetic, []).
handle_tasks_genetic(Request) :-
    tasks_controller:get_tasks_ordered_genetic(Response), % Call the controller
    cors_enable(Request, [methods([get]), headers([content_type])]),
    format('Access-Control-Allow-Origin: *\r\n'),
    format('Content-type: application/json\r\n\r\n'),
    reply_json(Response).




% Iniciar o servidor na porta 5000
start(Port) :- % Começa o servidor com a porta 'Port' - http://localhost:Port
    http_server(http_dispatch, [port(Port)]),
    asserta(port(Port)).

stop :-
    retract(port(Port)), !,
    http_stop_server(Port,_), !.




