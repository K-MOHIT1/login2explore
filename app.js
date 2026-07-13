
// ---- JPDB connection details ----
var TOKEN = "90935069|-31949247740913165|90903981";
var DB_NAME = "SCHOOL-DB";
var REL_NAME = "STUDENT-TABLE";

// record number of the row currently loaded in the form (only used in update mode)
var currentRecNo = null;


$(document).ready(function () {

    setInitialState();

    $("#Roll-No").on("blur", checkRollNo);

    $("#btnSave").on("click", saveRecord);
    $("#btnUpdate").on("click", updateRecord);
    $("#btnReset").on("click", setInitialState);


    $("#studentForm").on("submit", function (e) {
        e.preventDefault();
    });

});


// Step 2 of the assignment - empty form, only Roll No enabled,
// cursor on Roll No, all buttons disabled.
function setInitialState() {
    $("#studentForm")[0].reset();
    currentRecNo = null;

    clearAllErrors();
    hideMessage();

    $(".other-field").prop("disabled", true);
    $("#Roll-No").prop("disabled", false);

    $("#btnSave").prop("disabled", true);
    $("#btnUpdate").prop("disabled", true);
    $("#btnReset").prop("disabled", true);

    $("#Roll-No").focus();
}


// Runs when the user leaves the Roll No field.
function checkRollNo() {

    var rollNo = $("#Roll-No").val().trim();
    clearError("Roll-No");
    hideMessage();

    if (rollNo === "") {
        return;
    }

    if (!/^[A-Za-z0-9-]+$/.test(rollNo)) {
        showError("Roll-No", "Roll No can only have letters, numbers and hyphen.");
        return;
    }

    var keyJson = JSON.stringify({ "Roll-No": rollNo });

    var req = createGET_BY_KEYRequest(TOKEN, DB_NAME, REL_NAME, keyJson, false, false);

    $.ajaxSetup({ async: false });
    var resp = executeCommand(req, irlPartUrl);
    $.ajaxSetup({ async: true });

    if (resp.status === 200) {
        switchToUpdateMode(resp.data.record, resp.data.rec_no);
        showMessage("Record found for Roll No " + rollNo + ". You can update the details below.", "info");

    } else if (resp.status === 400) {
        // most likely DATA NOT FOUND, treat it as a new roll no
        switchToInsertMode();
        showMessage("New Roll No. Please fill in the rest of the form.", "info");

    } else {
        // token problem / server not reachable etc.
        showMessage("Could not check Roll No (" + resp.message + ").", "danger");
    }
}


// Step 3 (first case) - primary key not present yet.
function switchToInsertMode() {
    $(".other-field").prop("disabled", false);
    $("#Roll-No").prop("disabled", false);

    $("#btnSave").prop("disabled", false);
    $("#btnUpdate").prop("disabled", true);
    $("#btnReset").prop("disabled", false);

    $("#Full-Name").focus();
}


// Step 3 (second case) - primary key already exists, load the record
// into the form and lock the Roll No field.
function switchToUpdateMode(record, recNo) {

    $("#Full-Name").val(record["Full-Name"]);
    $("#Class").val(record["Class"]);
    $("#Birth-Date").val(record["Birth-Date"]);
    $("#Address").val(record["Address"]);
    $("#Enrollment-Date").val(record["Enrollment-Date"]);

    currentRecNo = recNo;

    $(".other-field").prop("disabled", false);
    $("#Roll-No").prop("disabled", true);

    $("#btnSave").prop("disabled", true);
    $("#btnUpdate").prop("disabled", false);
    $("#btnReset").prop("disabled", false);

    $("#Full-Name").focus();
}


// Save button - only used for a brand new roll no (insert).
function saveRecord() {

    if (!validateForm()) {
        return;
    }

    var data = collectFormData();


    var req = createPUTRequest(TOKEN, JSON.stringify(data), DB_NAME, REL_NAME);

    $.ajaxSetup({ async: false });
    var resp = executeCommand(req, imlPartUrl);
    $.ajaxSetup({ async: true });

    if (resp.status === 200) {
        setInitialState();
        showMessage("Student record saved successfully.", "success");
    } else {
        showMessage("Save failed: " + resp.message, "danger");
    }
}


// Update button - only used when the roll no was already found.
function updateRecord() {

    if (!validateForm()) {
        return;
    }

    if (currentRecNo === null) {
        showMessage("Nothing to update, please check the Roll No again.", "danger");
        return;
    }

    // (UPDATE only touches the columns we send, everything else stays as is.)
    var data = collectFormData();
    delete data["Roll-No"];

    // official jpdb-commons.js function
    var req = createUPDATERecordRequest(TOKEN, JSON.stringify(data), DB_NAME, REL_NAME, currentRecNo);

    $.ajaxSetup({ async: false });
    var resp = executeCommand(req, imlPartUrl);
    $.ajaxSetup({ async: true });

    if (resp.status === 200) {
        setInitialState();
        showMessage("Student record updated successfully.", "success");
    } else {
        showMessage("Update failed: " + resp.message, "danger");
    }
}

function collectFormData() {
    return {
        "Roll-No": $("#Roll-No").val().trim(),
        "Full-Name": $("#Full-Name").val().trim(),
        "Class": $("#Class").val(),
        "Birth-Date": $("#Birth-Date").val(),
        "Address": $("#Address").val().trim(),
        "Enrollment-Date": $("#Enrollment-Date").val()
    };
}


function validateForm() {

    clearAllErrors();
    var isValid = true;

    var rollNo = $("#Roll-No").val().trim();
    var fullName = $("#Full-Name").val().trim();
    var studentClass = $("#Class").val();
    var birthDate = $("#Birth-Date").val();
    var address = $("#Address").val().trim();
    var enrollDate = $("#Enrollment-Date").val();

    if (rollNo === "") {
        showError("Roll-No", "Roll No is required.");
        isValid = false;
    }

    if (fullName === "") {
        showError("Full-Name", "Full Name is required.");
        isValid = false;
    } else if (!/^[A-Za-z\s.]+$/.test(fullName)) {
        showError("Full-Name", "Full Name should contain only letters and spaces.");
        isValid = false;
    }

    if (studentClass === "") {
        showError("Class", "Please select a class.");
        isValid = false;
    }

    if (birthDate === "") {
        showError("Birth-Date", "Birth Date is required.");
        isValid = false;
    } else {
        var today = new Date().toISOString().split("T")[0];
        if (birthDate > today) {
            showError("Birth-Date", "Birth Date cannot be in the future.");
            isValid = false;
        }
    }

    if (address === "") {
        showError("Address", "Address is required.");
        isValid = false;
    }

    if (enrollDate === "") {
        showError("Enrollment-Date", "Enrollment Date is required.");
        isValid = false;
    } else if (birthDate !== "" && enrollDate < birthDate) {
        showError("Enrollment-Date", "Enrollment Date cannot be before Birth Date.");
        isValid = false;
    }

    return isValid;
}


function showError(fieldId, message) {
    var $field = $("#" + fieldId);
    $field.addClass("is-invalid");
    $field.siblings(".invalid-feedback").text(message);
}

function clearError(fieldId) {
    var $field = $("#" + fieldId);
    $field.removeClass("is-invalid");
    $field.siblings(".invalid-feedback").text("");
}

function clearAllErrors() {
    $(".is-invalid").removeClass("is-invalid");
    $(".invalid-feedback").text("");
}

function showMessage(text, type) {
    var $msg = $("#statusMessage");
    $msg.removeClass("alert-success alert-danger alert-info d-none");
    $msg.addClass("alert-" + type);
    $msg.text(text);
}

function hideMessage() {
    $("#statusMessage").addClass("d-none").text("");
}
