% Define o modulo~
:- module(routes, [buildings_url/1, floors_url/1, passages_url/1, rooms_url/1, lifts_url/1,maps_url/1]).

api_domain_url('http://10.9.10.11:4000/api').

% buildings url
buildings_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/buildings', URL).

% floors url
floors_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/floors', URL).

% passages url
passages_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/passages', URL).

% rooms url
rooms_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/rooms', URL).

% lifts url
lifts_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/lifts', URL).

% maps url
maps_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/floorMap', URL).
