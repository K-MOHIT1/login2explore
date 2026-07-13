# Student Enrollment Form

> A browser-based Student Enrollment form that reads and writes data to JsonPowerDB (JPDB), built for the Login2Xplore JPDB micro-project assignment.

![Status](https://img.shields.io/badge/status-completed-brightgreen)
![Made with JsonPowerDB](https://img.shields.io/badge/made%20with-JsonPowerDB-0d6efd)
![UI](https://img.shields.io/badge/UI-Bootstrap%205-7952B3)

Repository: [github.com/K-MOHIT1/login2explore](https://github.com/K-MOHIT1/login2explore)

## Table of contents

- [Description](#description)
- [Benefits of using JsonPowerDB](#benefits-of-using-jsonpowerdb)
- [Scope of functionalities](#scope-of-functionalities)
- [Illustrations](#illustrations)
- [Examples of use](#examples-of-use)
- [Getting started](#getting-started)
- [Project status](#project-status)
- [Release History](#release-history)
- [Sources](#sources)
- [Other information](#other-information)

## Description

This is a CRUD form for the `STUDENT-TABLE` relation inside the `SCHOOL-DB` database on JsonPowerDB. It's built with plain HTML, Bootstrap, jQuery and JPDB's official `jpdb-commons.js` helper library — no framework, no build step.

| Item        | Value          |
|-------------|----------------|
| Database    | SCHOOL-DB      |
| Relation    | STUDENT-TABLE  |
| Primary Key | Roll-No        |
| Fields      | Roll-No, Full-Name, Class, Birth-Date, Address, Enrollment-Date |

### Files

```
index.html    - the form (HTML + Bootstrap)
style.css     - a few basic custom styles
app.js        - all the form logic / JPDB calls
screenshot.png- screenshot used in this README
README.md     - this file
```

### How it works

1. On page load, only `Roll-No` is enabled and focused. Every other field and all three buttons (Save / Update / Reset) are disabled.
2. When `Roll-No` loses focus, a `GET_BY_KEY` request checks if that student already exists.
   - **Not found** → the rest of the fields unlock, `Save` and `Reset` become enabled, cursor moves to `Full-Name`.
   - **Found** → the record loads into the form, `Roll-No` locks, `Update` and `Reset` become enabled.
3. Every field is validated (no empty fields, plus a few basic checks) before `Save` or `Update` is allowed to run.
4. `Save` inserts a new row with `PUT`. `Update` modifies the existing row with `UPDATE`, using the `rec_no` that `GET_BY_KEY` returned earlier.
5. `Reset` clears the form and puts it back to the step-1 state.

## Benefits of using JsonPowerDB

A few reasons JPDB worked well for this assignment:

- **Nothing to install** — JPDB is accessed entirely over REST/HTTP with a connection token, so there's no local database server to set up.
- **JSON in, JSON out** — every request and response is plain JSON, which maps directly onto a JS/jQuery front end with no translation layer in between.
- **Schema-free relations** — columns don't need to be predefined up front. Saving the very first student automatically creates the `STUDENT-TABLE` relation and indexes its columns.
- **Primary-key style lookups out of the box** — commands like `GET_BY_KEY` and `UPDATE` give RDBMS-style insert/update behaviour without writing any SQL or defining a schema.
- **Ready-made client helpers** — `jpdb-commons.js` builds the request strings and makes the HTTP call, so `app.js` only has to call a function instead of hand-writing JSON payloads.
- **Quick to prototype with** — with no ORM, migrations, or server config to deal with, a working CRUD form like this one can be built and tested in a single sitting.

## Scope of functionalities

What this project currently does:

- Insert a new student record (`Save`) when the Roll No doesn't already exist.
- Look up a student by Roll No (`GET_BY_KEY`) as soon as the field loses focus.
- Load an existing record into the form and update it (`Update`) without touching the Roll No.
- Reset the form back to its starting state at any time (`Reset`).
- Client-side validation on every field before anything is sent to JPDB.

What it does not do (out of scope for this assignment):

- No listing/browsing of all students (no `GET_ALL` screen).
- No delete option (JPDB's `REMOVE` command isn't wired up).
- No login/user accounts — the connection token is shared by anyone who opens the page.
- No server-side validation — all checks happen in the browser only.

## Illustrations

Initial state — only `Roll No` is enabled, everything else is locked until a Roll No is entered:

![Student Enrollment Form screenshot](screenshot.png)

Once a Roll No is typed and the field loses focus, JPDB is checked with `GET_BY_KEY` and the rest of the form unlocks (new student → `Save` + `Reset` enabled; existing student → form fills in, `Update` + `Reset` enabled).

## Examples of use

**Saving a brand-new student** (Roll No `21CS045` doesn't exist yet) — this is the request `createPUTRequest()` builds when `Save` is clicked:

```json
{
  "token": "90935069|-31949247740913165|90903981",
  "dbName": "SCHOOL-DB",
  "cmd": "PUT",
  "rel": "STUDENT-TABLE",
  "jsonStr": {
    "Roll-No": "21CS045",
    "Full-Name": "Aditi Sharma",
    "Class": "10",
    "Birth-Date": "2010-04-12",
    "Address": "24 MG Road, Indore",
    "Enrollment-Date": "2024-06-01"
  }
}
```

**Updating that same student later** (`GET_BY_KEY` found it at `rec_no` 7) — this is what `createUPDATERecordRequest()` builds when `Update` is clicked:

```json
{
  "token": "90935069|-31949247740913165|90903981",
  "dbName": "SCHOOL-DB",
  "cmd": "UPDATE",
  "rel": "STUDENT-TABLE",
  "jsonStr": {
    "7": {
      "Full-Name": "Aditi Sharma",
      "Class": "11",
      "Birth-Date": "2010-04-12",
      "Address": "24 MG Road, Indore",
      "Enrollment-Date": "2024-06-01"
    }
  }
}
```

`app.js` never writes this JSON by hand — both payloads above come from the official helper functions in `jpdb-commons.js`:

- `createGET_BY_KEYRequest(token, dbName, relName, jsonObjStr, createTime, updateTime)`
- `createPUTRequest(token, jsonObj, dbName, relName)`
- `createUPDATERecordRequest(token, jsonObj, dbName, relName, recNo)`
- `executeCommand(reqString, apiEndPointUrl)`

`irlPartUrl` (`/api/irl`) and `imlPartUrl` (`/api/iml`) are also variables that already come from `jpdb-commons.js`, so `app.js` reuses them instead of hardcoding the paths again.

## Getting started

No build tools or installs needed — Bootstrap, jQuery and `jpdb-commons.js` are all loaded from a CDN.

```
# clone this repository
git clone https://github.com/K-MOHIT1/login2explore

# go into this project's folder
cd login2explore/student-enrollment

# then just open index.html in your browser
```

If your browser blocks the AJAX calls when the file is opened directly (some browsers are picky about `file://` pages), serve the folder with any static server — e.g. VS Code's "Live Server" extension — and open it through `http://localhost` instead.

## Project status

**Completed.** Built and submitted as a micro project for the Login2Xplore JsonPowerDB assignment (Topic 1 — Student Enrollment Form). All three flows (Save, Update, Reset) were tested end-to-end against a live JPDB instance.

Possible next steps if this gets extended further:

- Add a `Delete` button using JPDB's `REMOVE` command.
- Add a table/list view using `GET_ALL`.
- Move the connection token out of client-side JS.

## Release History

- **v1.0.0**
  - Full Save / Update / Reset flow wired up to JPDB (`GET_BY_KEY`, `PUT`, `UPDATE`)
  - Client-side validation added on all fields
  - README documented with setup and usage instructions, plus a UI screenshot
- **v0.1.0**
  - Initial project scaffold — form layout in `index.html`, Bootstrap styling, jQuery + `jpdb-commons.js` wired in

> Update this list each time a new version is tagged on [github.com/K-MOHIT1/login2explore](https://github.com/K-MOHIT1/login2explore) (e.g. `git tag v1.0.0`) so it stays accurate.

## Sources

- JPDB API documentation — https://login2explore.com/jpdb/docs.html
- `jpdb-commons.js` helper library — https://login2explore.com/jpdb/resources/js/0.0.4/jpdb-commons.js
- Bootstrap 5.3 — https://getbootstrap.com
- jQuery 3.7 — https://jquery.com

README references used while structuring this file:

- Mastering Markdown — https://guides.github.com/features/mastering-markdown/
- dbader/readme-template — https://github.com/dbader/readme-template
- amitmerchant1990/electron-markdownify — https://github.com/amitmerchant1990/electron-markdownify#readme
- BeAgarwal/JsonPowerDB — https://github.com/BeAgarwal/JsonPowerDB#readme

## Other information

- The connection token in `app.js` is tied to a login2explore account — treat it like a password. Don't commit it to a public repo if you don't want other people reading or writing to your database.
- `executeCommand()` in `jpdb-commons.js` only works correctly with synchronous AJAX, so `app.js` wraps every call in `$.ajaxSetup({ async: false })` / `$.ajaxSetup({ async: true })`, the same way the library uses it internally. Expect a synchronous-XHR deprecation warning in the browser console — it's harmless.
- The very first `Save` on a brand-new relation also creates `STUDENT-TABLE` automatically — that's normal JPDB `PUT` behaviour, not something this project does manually.
- No license file is included yet. Add one (e.g. MIT) to the repo if you want the reuse terms to be explicit.
