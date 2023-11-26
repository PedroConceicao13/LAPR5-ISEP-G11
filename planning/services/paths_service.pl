% Definir modulo
:- module(paths_service,[generate_liga_facts/0,generate_pisos/0,transform_passage_floor_numbers/0] ).

:- use_module('../routes/routes').
:- use_module('../persistence/base_conhecimento').
:- use_module('../repos/repo').
:- use_module(library(http/http_client)).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_json)).
:- use_module(library(http/json)).
:- use_module(library(http/json_convert)).


% Rule to assert liga facts based on passage facts
generate_liga_facts :-
    findall(passage(BuildingCodeA,BuildingCodeB,_, _), passage(BuildingCodeA,BuildingCodeB,_, _), PassageFacts),
    process_passages(PassageFacts, _).

% Process each passage and assert corresponding liga facts (avoid duplicates)
process_passages([], _).
process_passages([passage(BuildingCodeA,BuildingCodeB,_, _) | Rest], Processed) :-
    assertz(liga(BuildingCodeA, BuildingCodeB)),
    assertz(liga(BuildingCodeB, BuildingCodeA)),
    process_passages(Rest, [liga(BuildingCodeA, BuildingCodeB) | Processed]).


caminho_edificios(EdOr,EdDest,LEdCam):-caminho_edificios2(EdOr,EdDest,[EdOr],LEdCam).

caminho_edificios2(EdX,EdX,LEdInv,LEdCam):-!,reverse(LEdInv,LEdCam).
caminho_edificios2(EdAct,EdDest,LEdPassou,LEdCam):-(liga(EdAct,EdInt);liga(EdInt,EdAct)),\+member(EdInt,LEdPassou), !,
                                                               caminho_edificios2(EdInt,EdDest,[EdInt|LEdPassou],LEdCam).

todos_caminhos_edificios(EdOr,EdDest,LTCamEd):-findall(LEdCam,caminho_edificios(EdOr,EdDest,LEdCam),LTCamEd).


caminho_pisos(PisoOr,PisoDest,LEdCam,LLig):-pisos(EdOr,LPisosOr),member(PisoOr,LPisosOr),
                                 pisos(EdDest,LPisosDest),member(PisoDest,LPisosDest),
                                 caminho_edificios(EdOr,EdDest,LEdCam),
                                 segue_pisos(PisoOr,PisoDest,LEdCam,LLig).

segue_pisos(PisoDest,PisoDest,_,[]).
segue_pisos(PisoDest1,PisoDest,[EdDest],[elev(PisoDest1,PisoDest)]):-
    PisoDest\==PisoDest1,
    lift(EdDest,LPisos), member(PisoDest1,LPisos), member(PisoDest,LPisos).
segue_pisos(PisoAct,PisoDest,[EdAct,EdSeg|LOutrosEd],[cor(PisoAct,PisoSeg)|LOutrasLig]):-
    (passage(EdAct,EdSeg,PisoAct,PisoSeg);passage(EdSeg,EdAct,PisoSeg,PisoAct)),
    segue_pisos(PisoSeg,PisoDest,[EdSeg|LOutrosEd],LOutrasLig).
segue_pisos(PisoAct,PisoDest,[EdAct,EdSeg|LOutrosEd],[elev(PisoAct,PisoAct1),cor(PisoAct1,PisoSeg)|LOutrasLig]):-
    (passage(EdAct,EdSeg,PisoAct1,PisoSeg);passage(EdSeg,EdAct,PisoSeg,PisoAct1)),PisoAct1\==PisoAct,
    lift(EdAct,LPisos),member(PisoAct,LPisos),member(PisoAct1,LPisos),
    segue_pisos(PisoSeg,PisoDest,[EdSeg|LOutrosEd],LOutrasLig).


melhor_caminho_pisos(PisoOr,PisoDest,LLigMelhor):-
    findall(LLig,caminho_pisos(PisoOr,PisoDest,_,LLig),LLLig),
    menos_elevadores(LLLig,LLigMelhor,_,_).

menos_elevadores([LLig],LLig,NElev,NCor):-conta(LLig,NElev,NCor).
menos_elevadores([LLig|OutrosLLig],LLigR,NElevR,NCorR):-
    menos_elevadores(OutrosLLig,LLigM,NElev,NCor),
    conta(LLig,NElev1,NCor1),
    (((NElev1<NElev;(NElev1==NElev,NCor1<NCor)),!,NElevR is NElev1, NCorR is NCor1,LLigR=LLig);
     (NElevR is NElev,NCorR is NCor,LLigR=LLigM)).

conta([],0,0).
conta([elev(_,_)|L],NElev,NCor):-conta(L,NElevL,NCor),NElev is NElevL+1.
conta([cor(_,_)|L],NElev,NCor):-conta(L,NElev,NCorL),NCor is NCorL+1.



% Predicate to retrieve concatenated floor codes for a given building code
get_floor_codes(BuildingCode, FloorCodes) :-
    findall(Code, (floor(_, FloorNumber, BuildingCode), atomic_list_concat([BuildingCode, FloorNumber], Code)), FloorCodes).

% Predicate to generate the pisos facts based on existing data
generate_pisos :-
    findall(BuildingCode-FloorCodes, (building_code(BuildingCode), get_floor_codes(BuildingCode, FloorCodes)), PisosList),
    forall(member(Code-Floors, PisosList), assertz(pisos(Code, Floors))).

% Predicate to transform floor numbers into strings
transform_floor_numbers(FloorNumber, BuildingCode, FloorCode) :-
    atomic_list_concat([BuildingCode, FloorNumber], FloorCode).

% Predicate to transform floor numbers in the passage facts
transform_passage_floor_numbers :-
    forall(passage(BuildingCodeA, BuildingCodeB, FloorNumberA, FloorNumberB),
           (transform_floor_numbers(FloorNumberA, BuildingCodeA, FloorCodeA),
            transform_floor_numbers(FloorNumberB, BuildingCodeB, FloorCodeB),
            retract(passage(BuildingCodeA, BuildingCodeB, FloorNumberA, FloorNumberB)),
            assertz(passage(BuildingCodeA, BuildingCodeB, FloorCodeA, FloorCodeB)))).
