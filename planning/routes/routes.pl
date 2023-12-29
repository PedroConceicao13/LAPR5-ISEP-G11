% Define o modulo
:- module(routes, [buildings_url/1, floors_url/1, passages_url/1, rooms_url/1, lifts_url/1,maps_url/1]).

api_domain_url('http://localhost:4000/api').

% buildings url
buildings_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/buildings/algav', URL).

% floors url
floors_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/floors/algav', URL).

% passages url
passages_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/passages/algav', URL).

% rooms url
rooms_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/rooms/algav', URL).

% lifts url
lifts_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/lifts/algav', URL).

% maps url
maps_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/floorMap/algav', URL).

% tasks url
tasks_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/tasks', URL).
