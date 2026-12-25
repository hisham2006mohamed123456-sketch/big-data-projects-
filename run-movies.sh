cd "$(dirname "$0")"
pkill -f "node app.js"
docker stop mongo 2>/dev/null
cd movies-app && docker compose up --build -d && docker compose ps
