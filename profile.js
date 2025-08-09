// Get elements
const verifyBtn = document.getElementById("verifyBtn");
const modal = document.getElementById("verifyModal");
const confirmBtn = document.getElementById("confirmVerify");
const cancelBtn = document.getElementById("cancelVerify");

// Open modal on button click
verifyBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});

// Cancel verification
cancelBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Confirm verification
confirmBtn.addEventListener("click", () => {
    verifyBtn.innerText = "Requested ✅";
    verifyBtn.disabled = true;
    verifyBtn.style.background = "#50E3C2";
    localStorage.setItem("verificationRequested", "true");
    modal.style.display = "none";
    alert("Your verification request has been sent successfully!");
});

// Keep state after reload
window.onload = function() {
    if (localStorage.getItem("verificationRequested") === "true") {
        verifyBtn.innerText = "Requested ✅";
        verifyBtn.disabled = true;
        verifyBtn.style.background = "#50E3C2";
    }
};
