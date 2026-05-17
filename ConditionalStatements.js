function launchBrowser(browserName) {
    if (browserName === "chrome") {
        console.log("Browser selected:", browserName)
    } else {
        console.log("Browser selected:", browserName)
    }
}

function runTests(testType) {
    switch (testType) {
        case "smoke":
            console.log("Running smoke tests")
            break
        case "sanity":
            console.log("Running sanity tests")
            break
        case "regression":
            console.log("Running regression tests")
            break
        default:
            console.log("Unknown test type:", testType)
    }
}

launchBrowser("chrome")
runTests("smoke")