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

# Schéma d'API
```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://kapout.invalid/schemas/game-event",
  "type": "object",
  "required": ["type", "gameStatus", "phase", "playersScores", "currentQuestion", "answers", "deadline"],
  "properties": {
    "type": { "enum": ["snapshot", "game-reset", "new-challenger", "game-started", "new-question", "question-ended", "game-ended"] },
    "gameStatus": { "enum": ["pending", "playing", "ended"] },
    "phase": { "enum": ["pending", "countdown", "question", "reveal", "ended"] },
    "playersScores": { "type": "array", "items": { "$ref": "#/$defs/player" } },
    "currentQuestion": { "oneOf": [{ "$ref": "#/$defs/question" }, { "type": "null" }] },
    "answers": {
      "oneOf": [
        { "type": "null" },
        { "type": "array", "items": { "$ref": "#/$defs/revealedAnswer" } }
      ]
    },
    "deadline": { "type": ["string", "null"], "format": "date-time" },
    "players": { "type": "array", "items": { "$ref": "#/$defs/player" } },
    "question": { "$ref": "#/$defs/question" },
    "delta": { "type": "object", "additionalProperties": { "type": "integer", "minimum": 0 } }
  },
  "allOf": [
    { "if": { "properties": { "phase": { "const": "reveal" } }, "required": ["phase"] }, "else": { "properties": { "answers": { "type": "null" } } } }
  ],
  "$defs": {
    "player": {
      "type": "object", "additionalProperties": false,
      "required": ["id", "name", "avatar", "score"],
      "properties": {
        "id": { "type": "string", "format": "uuid" },
        "name": { "type": "string", "minLength": 1, "maxLength": 40 },
        "avatar": { "type": "string", "pattern": "^/api/avatars/[0-9a-f]{32}$", "description": "Root-relative URI of this player's picture. Resolve it against the API origin and fetch it with X-API-Key." },
        "score": { "type": "integer", "minimum": 0 }
      }
    },
    "question": {
      "type": "object", "additionalProperties": false,
      "required": ["id", "question", "multiple", "answers"],
      "properties": {
        "id": { "type": "string", "format": "uuid" },
        "question": { "type": "string" },
        "multiple": { "type": "boolean" },
        "answers": { "type": "array", "items": { "$ref": "#/$defs/answer" } }
      }
    },
    "answer": {
      "type": "object", "additionalProperties": false, "required": ["id", "answer"],
      "properties": { "id": { "type": "string", "format": "uuid" }, "answer": { "type": "string" } }
    },
    "revealedAnswer": {
      "type": "object", "additionalProperties": false, "required": ["id", "answer", "correct"],
      "properties": {
        "id": { "type": "string", "format": "uuid" },
        "answer": { "type": "string" }, "correct": { "type": "boolean" }
      }
    }
  }
}

```
