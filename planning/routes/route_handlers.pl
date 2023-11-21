:- use_module(library(http/http_client)).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_json)).
:- use_module(library(http/json)).
:- use_module(library(http/json_convert)).

% Definir os manipuladores de rotas
:- http_handler('/buildings', handle_buildings, []).
:- http_handler('/floors', handle_floors, []).

