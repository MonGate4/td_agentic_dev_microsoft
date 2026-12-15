# Notes API

- Base : `VITE_QUIZ_API_URL` est une origine HTTP(S), sans chemin. La clé de classe `VITE_QUIZ_API_KEY` est envoyée dans `X-API-Key`. Les variables Vite sont publiques dans le navigateur.
- `PUT /api/join` : multipart avec `playerName` et un fichier `avatar` facultatif, sans définir soi-même `Content-Type`. PNG ou JPEG statique, 65 536 octets et 256 × 256 pixels maximum. Réponse : `id`, jeton privé et `snapshot`. Une erreur `409 name_taken` signale un pseudo déjà utilisé.
- `GET /api/events` : SSE authentifié avec la clé de classe. Les trames nommées `game-event` contiennent les données du schéma local. Les commentaires sont des heartbeats. Chaque reconnexion commence par un snapshot, sans rejeu.
- Le snapshot et les événements donnent `gameStatus`, `phase`, `playersScores`, `currentQuestion`, `answers` et `deadline`. Phases : `pending`, `countdown`, `question`, `reveal`, `ended` ; les réponses révélées ne sont disponibles qu'en phase `reveal`.
- `POST /api/questions/{id}/answer` : JSON `{ "answers": [...] }`, clé de classe et `Authorization: Bearer <jeton privé>`. Plusieurs réponses sont possibles si `multiple` est vrai. Le serveur décide si la réponse arrive à temps et attribue les points.
- Les avatars ont une URI `/api/avatars/...` à résoudre sur l'origine de l'API et à charger par `fetch` avec `X-API-Key`, puis par URL d'objet. Un avatar introuvable doit avoir un substitut.
- Les erreurs JSON ont la forme `{ "error": { "code": "...", "message": "..." } }` ; notamment `invalid_avatar`, `avatar_too_large`, `avatar_dimensions` et `name_taken`.
- En développement, Vite relaie `/api` vers l'origine configurée. En production, le serveur doit autoriser l'origine du site, les méthodes et les headers nécessaires via CORS.
- La deadline est un horodatage serveur. Pour estimer le décalage d'horloge, utiliser le header HTTP `Date` lorsqu'il est disponible : en CORS, le serveur doit l'exposer avec `Access-Control-Expose-Headers`. Le schéma ne fournit pas d'horodatage de snapshot ; `Date` a une précision à la seconde et la latence limite la précision. Si aucune référence serveur n'est accessible, prévenir plutôt que promettre un chrono exact.
