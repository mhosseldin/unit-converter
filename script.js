const textInput = document.getElementById("text-input");
const btn = document.getElementById("convert-btn");
const errorMessage = document.getElementById("error-message");
const lengthResult = document.getElementById("length-result");
const volumeResult = document.getElementById("volume-result");
const massResult = document.getElementById("mass-result");

function roundToThree(num) {
  return num.toFixed(3);
}

function convertLength(value) {
  const metersToFeet = roundToThree(value * 3.28084);
  const feetToMeters = roundToThree(value / 3.28084);
  lengthResult.textContent = `${value} meters = ${metersToFeet} feet | ${value} feet = ${feetToMeters} meters`;
}

function convertVolume(value) {
  const litersToGallons = roundToThree(value * 0.264172);
  const gallonsToLiters = roundToThree(value / 0.264172);
  volumeResult.textContent = `${value} liters = ${litersToGallons} gallons | ${value} gallons = ${gallonsToLiters} liters`;
}

function convertMass(value) {
  const kilosToPounds = roundToThree(value * 2.20462);
  const poundsToKilos = roundToThree(value / 2.20462);
  massResult.textContent = `${value} kilos = ${kilosToPounds} pounds | ${value} pounds = ${poundsToKilos} kilos`;
}

btn.addEventListener("click", function () {
  // Get the input value
  const inputValue = textInput.value.trim();

  // Validatation check
  if (inputValue === "" || isNaN(inputValue)) {
    errorMessage.style.display = "block";
    lengthResult.textContent = "Enter a value and click Convert";
    volumeResult.textContent = "Enter a value and click Convert";
    massResult.textContent = "Enter a value and click Convert";
    return;
  }

  // If no error => Hide the errorMessage element
  errorMessage.style.display = "none";

  // Parse the input value to float
  const numValue = parseFloat(inputValue);

  // Call the conversion functions!
  convertLength(numValue);
  convertVolume(numValue);
  convertMass(numValue);
});

textInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    btn.click();
  }
});
