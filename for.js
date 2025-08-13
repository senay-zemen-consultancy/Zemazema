
if (localStorage.getItem("formSubmitted") === "true") {
    window.location.href = "https://lovat-alpha.vercel.app/"; 
}

// Listen for form submission
document.getElementById("myForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Stop default HTML submission

    // Save flag so they can't submit again
    localStorage.setItem("formSubmitted", "true");

    // Redirect to another page
    window.location.href = "https://lovat-alpha.vercel.app/";
});


window.onload = function() {
    setupSignaturePad("signature1", "signatureData1");
    setupSignaturePad("signature2", "signatureData2");
}

function setupSignaturePad(canvasId, inputId) {
    let canvas = document.getElementById(canvasId);
    let ctx = canvas.getContext("2d");
    let drawing = false;

    // Mouse events
    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mousemove", draw);

    // Touch events
    canvas.addEventListener("touchstart", startDrawing);
    canvas.addEventListener("touchend", stopDrawing);
    canvas.addEventListener("touchmove", draw);

    function startDrawing(e) {
        drawing = true;
        ctx.beginPath();
        ctx.moveTo(getX(e), getY(e));
        e.preventDefault();
    }

    function stopDrawing(e) {
        drawing = false;
        saveSignature();
        e.preventDefault();
    }

    function draw(e) {
        if (!drawing) return;
        ctx.lineTo(getX(e), getY(e));
        ctx.stroke();
        e.preventDefault();
    }

    function getX(e) {
        return e.type.includes("mouse") ? e.offsetX : e.touches[0].clientX - canvas.getBoundingClientRect().left;
    }

    function getY(e) {
        return e.type.includes("mouse") ? e.offsetY : e.touches[0].clientY - canvas.getBoundingClientRect().top;
    }

    function saveSignature() {
        document.getElementById(inputId).value = canvas.toDataURL();
    }

    window.clearSignature = function(num) {
        let targetCanvas = document.getElementById("signature" + num);
        let targetCtx = targetCanvas.getContext("2d");
        targetCtx.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
        document.getElementById("signatureData" + num).value = "";
    }
}

function start() {
    const password = document.getElementById("password").value;

    if (password === "Canada Office.24668") {
        // Redirect if password is correct
        window.location.href = "https://seven-blush.vercel.app/";
    } else {
        // Show alert if password is wrong
        alert("የይለፍ ቁጥሩን ተሳስተዋል እባክዎ እንደገና በትክክል አስገብተው ይሞክሩ.");
    }
}



