% Definir modulo
:- module(bc_controller, [carregar_bc/0]).

:- use_module('../routes/routes').
:- use_module('../persistence/base_conhecimento').
:- use_module('../repos/repo').
:- use_module(library(http/http_client)).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_json)).
:- use_module(library(http/json)).
:- use_module(library(http/json_convert)).

% Lógica para manipular a rota /buildings (exemplo)
get_buildings() :-
    routes:buildings_url(URL), % Obtem url da api
    http_get(URL, Response, []), % Envia http get
    json_to_prolog(Response, PrologData), % Transforma a lista json para uma lista prolog
    repo:save_buildings(PrologData).

get_floors() :-
    routes:floors_url(URL), % Obtem url da api
    http_get(URL, Response, []), % Envia http get
    json_to_prolog(Response, PrologData), % Transforma a lista json para uma lista prolog
    repo:save_floors(PrologData).

get_passages() :-
    routes:passages_url(URL), % Obtem url da api
    http_get(URL, Response, []), % Envia http get
    json_to_prolog(Response, PrologData), % Transforma a lista json para uma lista prolog
    repo:save_passages(PrologData).

get_rooms() :-
    routes:rooms_url(URL), % Obtem url da api
    http_get(URL, Response, []), % Envia http get
    json_to_prolog(Response, PrologData), % Transforma a lista json para uma lista prolog
    repo:save_rooms(PrologData).

get_lifts() :-
    routes:lifts_url(URL), % Obtem url da api
    http_get(URL, Response, []), % Envia http get
    json_to_prolog(Response, PrologData), % Transforma a lista json para uma lista prolog
    repo:save_lifts(PrologData).

get_maps() :-
    routes:maps_url(URL), % Obtem url da api
    http_get(URL, Response, []), % Envia http get
    json_to_prolog(Response, PrologData), % Transforma a lista json para uma lista prolog
    repo:save_maps(PrologData).

get_tasks() :-
    routes:tasks_url(URL), % Obtem url da api
    http_get(URL, Response, []), % Envia http get
    json_to_prolog(Response, PrologData), % Transforma a lista json para uma lista prolog
    repo:save_tasks(PrologData),
    repo:save_surveillance_tasks(PrologData).


% Método principal para carregar todos os componente de dominio
carregar_bc() :-
    get_buildings,
    get_floors,
    get_passages,
    get_rooms,
    get_lifts,
    get_maps,
    get_tasks.
