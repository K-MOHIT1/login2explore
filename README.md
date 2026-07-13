# Student Enrollment Form using JsonPowerDB

![Status](https://img.shields.io/badge/Status-Completed-brightgreen)
![Database](https://img.shields.io/badge/Database-JsonPowerDB-blue)
![Frontend](https://img.shields.io/badge/Frontend-HTML%20%7C%20Bootstrap%20%7C%20jQuery-orange)

A simple browser-based Student Enrollment application built using
**HTML, Bootstrap, jQuery, and JsonPowerDB (JPDB)**. The application
allows users to add new student records, retrieve existing records using
Roll Number, update records, and reset the form. It was developed as
part of the **Login2Xplore JsonPowerDB Micro Project**. **Repository:**
[K-MOHIT1/login2explore](https://github.com/K-MOHIT1/login2explore)

------------------------------------------------------------------------

## Table of Contents

-   Description
-   Benefits of using JsonPowerDB
-   Features
-   Project Structure
-   Working
-   Installation
-   Illustrations
-   Release History
-   Project Status
-   Security Note
-   License

------------------------------------------------------------------------

## Description

The Student Enrollment Form is a CRUD-based web application that
communicates directly with JsonPowerDB using its REST APIs and the
official `jpdb-commons.js` library.

The application stores student information in the **SCHOOL-DB** database
inside the **STUDENT-TABLE** relation.

### Student Details

  Field
  -----------------
  Roll Number
  Full Name
  Class
  Birth Date
  Address
  Enrollment Date

The application automatically checks whether a student already exists
using **GET_BY_KEY**. If the record exists, the form loads the data for
updating. Otherwise, it enables the Save option to create a new record.

------------------------------------------------------------------------

## Benefits of using JsonPowerDB

-   Fast and lightweight NoSQL database.
-   REST API based communication.
-   Stores data in JSON format.
-   No complex database installation required.
-   Easy integration with JavaScript applications.
-   High performance for CRUD operations.
-   Official helper library (`jpdb-commons.js`) simplifies API calls.

------------------------------------------------------------------------

## Features

-   Add new student records to JsonPowerDB.
-   Search for a student using Roll Number.
-   Update existing student details.
-   Client-side validation.
-   Reset the form.
-   Responsive Bootstrap UI.

------------------------------------------------------------------------

## Project Structure

``` text
.
├── index.html
├── app.js
├── style.css
├── images/
│   └── screenshot.png
└── README.md
```

------------------------------------------------------------------------

## How the Application Works

1.  Only the Roll Number field is enabled initially.
2.  After entering the Roll Number, the application checks the database
    using **GET_BY_KEY**.
3.  If the record is not found:
    -   Remaining fields become editable.
    -   Save and Reset buttons are enabled.
4.  If the record exists:
    -   Existing data is loaded automatically.
    -   Update and Reset buttons are enabled.
5.  Save inserts a new record using **PUT**.
6.  Update modifies the existing record using **UPDATE**.
7.  Reset clears the form and restores the initial state.

------------------------------------------------------------------------

## Installation

Clone the repository.

``` bash
git clone https://github.com/K-MOHIT1/login2explore.git
```

Open the project folder and launch `index.html` using Live Server or any
static web server.

Before running the project, replace the placeholder connection token
inside `app.js`.

``` javascript
const connToken = "<YOUR_CONNECTION_TOKEN>";
```

------------------------------------------------------------------------

## Illustrations

### Home Screen

![Home Screen](images/screenshot.png)

## Example API Request

``` json
{
  "token": "<YOUR_CONNECTION_TOKEN>",
  "dbName": "SCHOOL-DB",
  "cmd": "PUT",
  "rel": "STUDENT-TABLE",
  "jsonStr": {
    "Roll-No": "21CS045",
    "Full-Name": "Aditi Sharma"
  }
}
```

------------------------------------------------------------------------

## Release History

### v1.0.0

-   Student Enrollment Form completed.
-   Implemented GET_BY_KEY, PUT and UPDATE operations.
-   Added client-side validation.
-   Added responsive Bootstrap interface.
-   Added complete project documentation.

------------------------------------------------------------------------

## Project Status

**Completed**

Developed as a micro project for the Login2Xplore JsonPowerDB
assignment.

### Future Improvements

-   Delete student records
-   View all student records
-   Improve form validation
-   Search using multiple fields

------------------------------------------------------------------------

## Security Note

For security reasons, the actual JsonPowerDB connection token has
**not** been included in this repository.

Replace

``` javascript
<YOUR_CONNECTION_TOKEN>
```

with your own connection token before running the project.

Never commit your actual token to a public GitHub repository.

------------------------------------------------------------------------

## License

This project is created for educational purposes as part of the
Login2Xplore JsonPowerDB assignment.

Feel free to fork the repository and modify it for learning purposes.
