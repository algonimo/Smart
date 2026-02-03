// QR Code Scanner Logic

let html5QrcodeScanner;

function requestCameraPermission() {
    // This is handled by the library, but we can manage UI states here
}

function initScanner(onScanSuccessCallback) {
    // If the element exists
    if (!document.getElementById("reader")) return;

    html5QrcodeScanner = new Html5QrcodeScanner(
        "reader", { fps: 10, qrbox: 250 }
    );

    html5QrcodeScanner.render(onScanSuccessCallback, onScanFailure);
}

function onScanFailure(error) {
    // handle scan failure, usually better to ignore and keep scanning.
    // console.warn(`Code scan error = ${error}`);
}

function stopScanner() {
    if (html5QrcodeScanner) {
        html5QrcodeScanner.clear();
    }
}
