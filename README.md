# GitHub API

## Goals:

- Connect to the github API.
- Show the GitHub user profile and repositories.

## Instructions:

1. Install npm package management(install Node.js first).
```
npm init -y
```
2. Add the commands:
```
npm install express dotenv axios
```
3. Create a file .env inside public folder where you gonna save your Github credentials:

- CLIENT_ID=
- CLIENT_SECRET=
- CALLBACK_URL=http://localhost:3000/callback (to run in local)

4. Run the command:
```
node server.js
```
5. Unit test command(optional): only to run some example test inside the project with Jest
```
npm install --save-dev jest
```