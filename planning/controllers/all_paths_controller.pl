:-module(all_paths_controller, [get_rooms_received/3]).


:- use_module('../routes/routes').
:- use_module('../persistence/base_conhecimento').
:- use_module('../repos/repo').
:- use_module('../services/paths_service').
:- use_module('../services/floorMap_service').
:- use_module('../controllers/bc_controller').
:- use_module(library(http/http_client)).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_json)).
:- use_module(library(http/json)).
:- use_module(library(http/json_convert)).


get_rooms_received(Param1,Param2, Response) :-
  main:bootstrap,
  paths_service:generate_liga_facts,
  paths_service:generate_pisos,
  atom_string(Origin, Param1),
  atom_string(End, Param2),
  room(Origin,X),
  room(End,Y),
  floor(X,_,B),
  floor(Y,_,D),
  paths_service:caminho_edificios(B,D,LEdCam),
  paths_service:melhor_caminho_pisos(X,Y,LLigMelhor),
  floorMap_service:execute_operations(LLigMelhor,Origin,End, Paths, _),
  floorMap_service:format_response(Paths,LEdCam,LLigMelhor,Response),
  retractall(liga(_, _)),
  retractall(pisos(_, _)),
  retractall(passage2(_, _, _, _)), !.



