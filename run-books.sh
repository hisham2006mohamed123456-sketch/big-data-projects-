cd "$(dirname "$0")"
(cd movies-app && docker compose down)
pkill -f "node app.js"
docker start mongo 2>/dev/null || docker run -d --name mongo -p 27017:27017 mongo:8
cd books-app && npm install && npm start
