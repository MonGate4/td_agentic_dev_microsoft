# TD Agentic Dev 2026-27
Implémenter un client pour un service de quiz.

Swagger: https://k.lvovan.dev/openapi.yaml
API Key utilise le header X-API-Key

## Objectif
Implémenter un client web de la meilleure qualité possible pour le service de quiz. Réduire les coûts de hosting au maximum.

# User stories
| ID  | User story | Critère d'acceptation |
|-----|------------|-----------------------|
| US1 | En tant que joueur, je veux rejoindre la partie avec un pseudo et un avatar rigolo, afin de participer. | Le formulaire appelle l'API « join game » |
| US2 | En tant que joueur, je veux être prévenu si mon pseudo est déjà pris, afin d'en choisir un autre. | L'erreur renvoyée par l'API est affichée clairement |
| US3 | En tant que joueur, je veux voir les autres joueurs arriver en temps réel, afin de savoir qui participe. | La liste se met à jour via les événements SSE |
| US4 | En tant que joueur, je veux répondre dans le temps imparti, afin de jouer à armes égales. | Le minuteur utilise la durée envoyée par le serveur |
| US5 | En tant que joueur, je veux voir mon classement en fin de partie, afin de situer ma performance. | Le classement s'affiche quand le jeu se termine |
| US6 | En tant que joueur, je veux jouer sur mobile comme sur desktop, afin de participer depuis n'importe quel appareil. | Interface responsive, deux mises en page |
| US7 | En tant qu'utilisateur, je veux une interface accessible, afin que tout le monde puisse jouer. | Contrastes, navigation au clavier, libellés |

# Connectivité
Swagger: https://k.lvovan.dev/openapi.yaml
API Key utilise le header X-API-Key

# Schéma des évènements de jeu

[Schema JSON](/schema/game-event.schema.json)
