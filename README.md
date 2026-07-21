# 🚀 Learning Node.js — From Scratch

> **My personal Node.js learning journey** — starting from the very basics and building up to a full Express + MongoDB web app.

---

## 📁 Project Structure

```
learn node/
│
├── 📄 package.json              ← Project dependencies
│
└── 📂 from_scrach/              ← All learning exercises
    │
    ├── 📄 app.js                ← 1️⃣  Node.js Basics
    ├── 📄 people.js             ← 2️⃣  Module Exports (data)
    ├── 📄 module.js             ← 2️⃣  Module Imports (require)
    │
    ├── 📂 file_system/          ← 3️⃣  File System (fs module)
    │   ├── app.js               ←     Read, Write, mkdir, rmdir
    │   └── node.txt             ←     Sample text file
    │
    ├── 📂 server/               ← 4️⃣  HTTP Server (no framework)
    │   └── create_server.js     ←     Routing, static file serving
    │
    └── 📂 express/              ← 5️⃣  Express + MongoDB (First Project!)
        ├── app.js               ←     Express app, routes, EJS views
        ├── 📂 models/
        │   └── user.js          ←     Mongoose User schema/model
        └── 📂 views/
            ├── index.ejs        ←     List all users
            ├── about.ejs        ←     About page
            ├── add_user.ejs     ←     Add a new user form
            └── 404.ejs          ←     Not found page
```

---

## 📚 Learning Steps (In Order)

### 1️⃣  Node.js Basics — `from_scrach/app.js`

The very first things I learned about Node.js:

| Concept | What I practiced |
|--------|-----------------|
| Arrow functions | `const greet = (name) => { ... }` |
| `setTimeout` | Run code once after a delay |
| `setInterval` | Run code repeatedly on a timer |
| `clearInterval` | Stop a repeating timer |
| Global variables | `__dirname`, `__filename` |
| Built-in modules | `require('os')` → `os.platform`, `os.homedir` |

```js
// Arrow function
const great = (name) => {
    console.log("hello " + name);
}
great("eyosi");

// Timer + Interval
const int = setInterval(() => {
    console.log("this displays every 3 seconds");
}, 3000);

setTimeout(() => {
    clearInterval(int);
    console.log("stopped after 3 seconds");
}, 3000);

// Global variables
console.log(__dirname);   // current directory path
console.log(__filename);  // current file path

// OS module
const os = require("os");
console.log(os.platform, os.homedir);
```

---

### 2️⃣  Modules (CommonJS) — `people.js` + `module.js`

Learned how Node.js modules work — exporting and importing data between files.

**Exporting** (`people.js`):
```js
const people = ["Eyosi", "Efrem", "Alex", "Slame"];
const age    = [22, 25, 52, 45];

module.exports = { people, age };
```

**Importing** (`module.js`):
```js
const { people } = require("./people.js");
console.log(people);
// → ["Eyosi", "Efrem", "Alex", "Slame"]
```

> 💡 **Key concept**: `module.exports` is how you share code between files in Node.js.

---

### 3️⃣  File System Module — `from_scrach/file_system/`

Learned the `fs` (File System) built-in module to interact with files and directories.

```js
const fs = require("fs");

// ✅ Read a file
fs.readFile("./node.txt", (err, result) => {
    console.log(result.toString());
});

// ✅ Write to a file
fs.writeFile("./node.txt", "my name is eyosi", () => {
    console.log("file written!");
});

// ✅ Create a directory (only if it doesn't exist)
if (!fs.existsSync("./eyosi")) {
    fs.mkdir("./eyosi", (err) => {
        console.log("directory created!");
    });
}

// ✅ Remove a directory
fs.rmdir("./eyosi", (err) => {
    if (err) console.log(err);
});
```

| Method | What it does |
|--------|-------------|
| `fs.readFile()` | Read contents of a file (async) |
| `fs.writeFile()` | Write/overwrite a file (async) |
| `fs.existsSync()` | Check if a file/directory exists (sync) |
| `fs.mkdir()` | Create a new directory |
| `fs.rmdir()` | Remove a directory |

---

### 4️⃣  HTTP Server (No Framework) — `from_scrach/server/`

Built a web server using Node's built-in `http` module — **no Express yet!**

```js
const http = require("http");
const fs   = require("fs");
const _    = require("lodash");

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "text/html");
    let path = "../views/";

    switch (req.url) {
        case "/":          path += "index.html";      res.statusCode = 200; break;
        case "/about_page": path += "about_page.html"; res.statusCode = 200; break;
        case "/about-me":
            res.statusCode = 301;
            res.setHeader("location", "about_page");
            res.end();
            break;
        default:           path += "404.html";        res.statusCode = 404; break;
    }

    fs.readFile(path, (err, data) => {
        if (err) { console.log(err); res.end(); }
        else res.end(data);
    });
});

server.listen(3000, "localhost", () => {
    console.log("Server is listening on http://localhost:3000");
});
```

> 💡 **Key concepts**: manual routing with `switch`, serving HTML files with `fs`, HTTP status codes, 301 redirects.

---

### 5️⃣  Express + MongoDB — `from_scrach/express/` ⭐ First Real Project!

The biggest step — built a full web app with Express, Mongoose, and EJS templates!

#### 🔧 Tech Stack

| Tool | Purpose |
|------|---------|
| **Express** | Web framework (routing, middleware) |
| **Mongoose** | MongoDB ODM (models, schemas) |
| **EJS** | Template engine for HTML views |
| **MongoDB** | Database (running locally) |

#### 🗺️ Routes

| Method | Route | What it does |
|--------|-------|-------------|
| `GET` | `/` | Redirects to `/all_user` |
| `GET` | `/all_user` | Shows all users from MongoDB |
| `GET` | `/about` | About page with user list |
| `GET` | `/add_users` | Form to add a new user |
| `POST` | `/users` | Saves new user to database |
| `GET` | `/adduser` | Quick-add a hardcoded user |
| `GET` | `/getbyid` | Find a user by MongoDB ID |
| `*` | `(any)` | Custom 404 page |

#### 🗄️ Mongoose User Model

```js
const mongoose   = require("mongoose");
const UserSchema = new mongoose.Schema({
    name: { type: String },
    age:  { type: String }
});
const User = mongoose.model("User", UserSchema);
module.exports = User;
```

#### ▶️ How to run the Express app

```bash
# 1. Make sure MongoDB is running locally first!
# 2. Install dependencies:
npm install

# 3. Start the server:
node from_scrach/express/app.js

# Or with auto-restart on file changes:
nodemon from_scrach/express/app.js
```

Open your browser: **http://localhost:3000**

---

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `express` | ^5.2.1 | Web framework |
| `mongoose` | ^9.7.4 | MongoDB ODM |
| `ejs` | ^6.0.1 | Template engine |
| `lodash` | ^4.18.1 | Utility library |
| `nodemon` | ^3.1.14 | Auto-restart on changes |

```bash
npm install
```

---

## 🧠 Learning Path Summary

```
Node.js Basics ──► Modules ──► File System ──► HTTP Server ──► Express + MongoDB
     1                2             3               4                 5
  (Timers,         (import/       (read,         (routing,         (full stack
  globals, os)      export)       write,          serve HTML        web app!)
                                  mkdir)          files)
```

| # | Topic | Key Tool/Module |
|---|-------|----------------|
| 1 | Node basics, timers, globals | Built-in JS + `os` |
| 2 | CommonJS modules | `require` / `module.exports` |
| 3 | File operations | `fs` |
| 4 | HTTP server & routing | `http`, `lodash` |
| 5 | Full web app | `express`, `mongoose`, `ejs` |

---

> 🎉 **This is my first Node.js project — built by learning from scratch!**
