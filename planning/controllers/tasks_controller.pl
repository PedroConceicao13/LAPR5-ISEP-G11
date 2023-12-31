:-module(tasks_controller, [get_tasks_ordered_all_cases/1]).


:- use_module('../routes/routes').
:- use_module('../persistence/base_conhecimento').
:- use_module('../repos/repo').
:- use_module('../services/paths_service').
:- use_module('../services/floorMap_service').
:- use_module('../controllers/bc_controller').
:- use_module('../services/tasks_service').
:- use_module(library(http/http_client)).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_json)).
:- use_module(library(http/json)).
:- use_module(library(http/json_convert)).


get_tasks_ordered_all_cases(Response) :-
  main:bootstrap,
  tasks_service:calculate_task_distances,
  tasks_service:get_list_of_task_distances(BestPermutation,_),
  tasks_service:format_response(BestPermutation,Responses),
  Response = Responses,
  retractall(bc:task(_,_,_)), !.

get_tasks_ordered_genetic(Response) :-
  main:bootstrap,
  tasks_service:calculate_task_distances,
  findall(_, bc:task(_, _, _), Tasks), length(Tasks, NumTasks),
  assertz(bc:tarefas(NumTasks)),
  tasks_service:gera(BestPermutation),
  tasks_service:format_response(BestPermutation,Responses),
  Response = Responses,
  retractall(bc:task(_,_,_)), !.
