# CampusRoll
A MERN student directory by Keshu Rajput, CSE 23.

Search by name, branch or roll number. Add, edit and remove students and track average marks and branch count. Express serves React and the REST API on the same port. MongoDB stores records in campusRoll.students with a unique roll number index.

## Local setup
Start MongoDB on localhost:27017 or set MONGODB_URI in the environment. With Node 22 or 24 run npm install, npm test and npm start. Open http://localhost:3009. Stop lab 09 first or choose another PORT. Tests use an in-memory collection.

## Deploy
Connect the repository to a Node web service with npm install as build command and npm start as start command. Set MONGODB_URI as a secret with access to the campusRoll database and allow the host to connect in Atlas. Use the assigned PORT. Verify the root page loads and an added record survives refresh. Duplicate roll numbers return 409.

## Student API

POST /students with JSON such as `{"name":"Rahul Sharma","branch":"CSE","rollNo":101,"age":20,"marks":85}`. Expect 201 and an _id.
GET /students lists records by roll number. PUT /students/:id takes the full edited JSON and returns 200. DELETE /students/:id returns 204. Replace :id with the returned MongoDB ID. Invalid data returns 400 and a missing record returns 404.

Use fictional records only. This classroom demo has no login and anyone with access can change data.
