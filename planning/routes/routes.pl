% Define o modulo~
:- module(routes, [buildings_url/1]).

api_domain_url('http://10.9.10.11:4000/api').

% buildings url
buildings_url(URL) :-
    api_domain_url(MAIN),
    atom_concat(MAIN, '/buildings', URL).

