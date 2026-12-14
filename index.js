const textbox = document.getElementById("textbox");
const tofarren = document.getElementById("cf");
const tocel = document.getElementById("fc");
const submitButton = document.getElementById("submit-button");
const res = document.getElementById("result");

function updateSubmitState() {
    const hasTemperature = textbox.value.trim() !== "" && Number.isFinite(textbox.valueAsNumber);
    submitButton.disabled = !hasTemperature || (!tofarren.checked && !tocel.checked);
}

function convert() {
    const temp = textbox.valueAsNumber;

    if (!Number.isFinite(temp)) {
        return;
    }

    if (tofarren.checked) {
        res.textContent = (((temp * 9) / 5) + 32).toFixed(1) + "℉";
    } else if (tocel.checked) {
        res.textContent = (((temp - 32) * 5) / 9).toFixed(1) + "℃";
    }
}

textbox.addEventListener("input", updateSubmitState);
tofarren.addEventListener("change", updateSubmitState);
tocel.addEventListener("change", updateSubmitState);
updateSubmitState();