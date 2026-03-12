# English Dictionary

A simple English dictionary website with frontend and backend. Search for any word to see definitions, parts of speech, and example sentences.

**Tech stack:** Node.js, Express, vanilla HTML/CSS/JavaScript, [Free Dictionary API](https://dictionaryapi.dev/)

## How to Run

1. Open a terminal in this folder
2. Install dependencies: `npm install`
3. Start the server: `node server.js`
4. Open http://localhost:3000 in your browser (not the HTML file directly)
5. Type a word and click Search

**Note (Windows):** If your project is on a different drive, use `cd /d "path\to\folder"` to change directory before running the commands.

## Project Structure

- `server.js` - Backend (Express server, fetches from dictionary API)
- `public/index.html` - Main page
- `public/style.css` - Styling
- `public/app.js` - Frontend logic (search, display results)
