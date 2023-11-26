% Define module
:- module(server, [start/1, stop/0]).

:- use_module('../persistence/base_conhecimento').
:- use_module('../controllers/all_paths_controller').
:- use_module(library(http/http_client)).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_dispatch)).
:- use_module(library(http/http_parameters)).
:- use_module(library(http/http_header)).
:- use_module(library(http/http_json)).
:- use_module(library(http/http_cors)).

:- http_handler('/', options_request_handler, [method(options)]).
   options_request_handler(_Request) :-
   cors_enable,
   format('~n'). % Empty reply to all CORS preflight requests

:- http_handler('/data', data_handler, []).
data_handler(_Request) :-
    cors_enable,
    format('Access-Control-Allow-Origin: *\r\n'), % Permitir solicitações de qualquer origem
    format('Content-type: application/json\r\n\r\n'), % Tipo de conteúdo JSON
    Reply = { message: "Exemplo de dados JSON do servidor Prolog" },
    format('~q', [Reply]). % Imprimir os dados JSON diretamente

:- http_handler('/rooms', handle_rooms, []).
handle_rooms(Request) :-
    http_parameters(Request, [param1(Param1, [string]), param2(Param2, [string])]), % Extract parameters from the request
    get_rooms_received(Param1, Param2, Response), % Call the controller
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




