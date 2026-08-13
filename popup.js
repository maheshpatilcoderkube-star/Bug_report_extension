// ==========================================
// Toast Alert
// ==========================================

let toastTimer;

function showAlert(message, type = "error") {

    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.className = "";

    toast.textContent = message;

    toast.classList.add(type);
    toast.classList.add("show");


    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}



// ==========================================
// Auto Get Current URL
// ==========================================

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {

    if (tabs.length > 0) {
        document.getElementById("url").value = tabs[0].url;
    }

});


// ==========================================
// Elements
// ==========================================

const bugType = document.getElementById("bugType");
const screenSizeField = document.getElementById("screenSizeField");


function toggleScreenSize() {

    if (
        bugType.value === "Design Bug" ||
        bugType.value === "Responsive Bug"
    ) {

        screenSizeField.style.display = "block";

    } else {

        screenSizeField.style.display = "none";

    }

}


// ==========================================
// Load Last Saved Values
// ==========================================

chrome.storage.local.get([

    "bugType",
    "screen",
    "module",
    "severity",
    "os",
    "browser",
    "screenSize"

], (data) => {


    if (data.bugType)
        bugType.value = data.bugType;


    if (data.screen)
        document.getElementById("screen").value = data.screen;


    if (data.module)
        document.getElementById("module").value = data.module;


    if (data.severity)
        document.getElementById("severity").value = data.severity;


    if (data.os)
        document.getElementById("os").value = data.os;


    if (data.browser)
        document.getElementById("browser").value = data.browser;


    if (data.screenSize)
        document.getElementById("screenSize").value = data.screenSize;


    document.getElementById("attachment").value = "";
    document.getElementById("description").value = "";


    toggleScreenSize();

});


// Change Event

bugType.addEventListener("change", toggleScreenSize);


// ==========================================
// Submit
// ==========================================

document.getElementById("submit").addEventListener("click", () => {


    const submitBtn = document.getElementById("submit");


    const bugData = {


        bugType: bugType.value,


        attachment: document.getElementById("attachment").value.trim(),


        screen: document.getElementById("screen").value.trim(),


        module: document.getElementById("module").value.trim(),


        description: document.getElementById("description").value.trim(),


        severity: document.getElementById("severity").value,


        os: document.getElementById("os").value,


        browser: document.getElementById("browser").value,


        screenSize: document.getElementById("screenSize").value,


        url: document.getElementById("url").value

    };



    // Validation

    if (

        bugData.attachment === "" ||
        bugData.screen === "" ||
        bugData.module === "" ||
        bugData.description === "" ||
        bugData.severity === "" ||
        bugData.os === "" ||
        bugData.browser === ""

    ) {


        showAlert("🚫 Please fill all required fields.", "error");


        return;

    }


    if (

        (bugData.bugType === "Design Bug" ||
        bugData.bugType === "Responsive Bug")

        && bugData.screenSize === ""

    ) {


        showAlert("❗Please fill all required fields.", "error");


        return;

    }



    submitBtn.disabled = true;

    submitBtn.innerText = "Submitting...";



    fetch("https://script.google.com/macros/s/AKfycbz4KINt5JwFIEvnSK9zDxRSzTT9ekL75qWfvHlDCcIGWub9FapA3xafH_ZC5kCPbA7a/exec", {


        method: "POST",


        headers: {

            "Content-Type": "application/json"

        },


        body: JSON.stringify(bugData)


    })


    .then(res => {


        if (!res.ok) {

            throw new Error("Submit Failed");

        }


        return res.text();


    })


    .then(() => {


        chrome.storage.local.set({


            bugType: bugData.bugType,

            screen: bugData.screen,

            module: bugData.module,

            severity: bugData.severity,

            os: bugData.os,

            browser: bugData.browser,

            screenSize: bugData.screenSize


        }, () => {


            showAlert("✅ Bug reported successfully.", "success");


            setTimeout(() => {

                window.close();

            }, 1200);


        });


    })


    .catch(err => {


        submitBtn.disabled = false;


        submitBtn.innerText = "Report Bug";


        showAlert(err.message, "error");


    });


});



// ==========================================
// Submit Form on Enter Key
// ==========================================

document.addEventListener("keydown", (event) => {


    if (event.key === "Enter") {


        event.preventDefault();


        const submitBtn = document.getElementById("submit");


        if (!submitBtn.disabled) {

            submitBtn.click();

        }


    }


}, true);