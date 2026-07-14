const temperatureInput = document.getElementById("temperatureInput");

const fromUnits = document.getElementById("fromUnits");
const toUnits = document.getElementById("toUnits");

const convertBtn = document.getElementById("convertBtn");
const resetBtn = document.getElementById("resetBtn");
const swapBtn = document.getElementById("swapBtn");

const inputSymbol = document.getElementById("inputSymbol");
const errorMessage = document.getElementById("errorMessage");

const resultPanel = document.getElementById("resultPanel");
const resultNumber = document.getElementById("resultNumber");
const resultSymbol = document.getElementById("resultSymbol");
const resultUnitLabel = document.getElementById("resultUnitLabel");
const conversionFormula = document.getElementById("conversionFormula");


let fromUnit = "celsius";
let toUnit = "fahrenheit";


const unitDetails = {
    celsius: {
        symbol: "°C",
        label: "CELSIUS"
    },

    fahrenheit: {
        symbol: "°F",
        label: "FAHRENHEIT"
    },

    kelvin: {
        symbol: "K",
        label: "KELVIN"
    }
};


// =============================
// SELECT FROM UNIT
// =============================

fromUnits.addEventListener("click", (event) => {
    const button = event.target.closest(".unit-btn");

    if (!button) {
        return;
    }

    fromUnit = button.dataset.unit;

    updateActiveButton(fromUnits, button);

    inputSymbol.textContent =
        unitDetails[fromUnit].symbol;

    clearError();
});


// =============================
// SELECT TO UNIT
// =============================

toUnits.addEventListener("click", (event) => {
    const button = event.target.closest(".unit-btn");

    if (!button) {
        return;
    }

    toUnit = button.dataset.unit;

    updateActiveButton(toUnits, button);

    updateResultUnit();

    clearError();
});


// =============================
// UPDATE ACTIVE BUTTON
// =============================

function updateActiveButton(container, activeButton) {
    const buttons =
        container.querySelectorAll(".unit-btn");

    buttons.forEach((button) => {
        button.classList.remove("active");
    });

    activeButton.classList.add("active");
}


// =============================
// CONVERT TO CELSIUS
// =============================

function convertToCelsius(value, unit) {
    if (unit === "celsius") {
        return value;
    }

    if (unit === "fahrenheit") {
        return (value - 32) * 5 / 9;
    }

    if (unit === "kelvin") {
        return value - 273.15;
    }
}


// =============================
// CONVERT FROM CELSIUS
// =============================

function convertFromCelsius(value, unit) {
    if (unit === "celsius") {
        return value;
    }

    if (unit === "fahrenheit") {
        return (value * 9 / 5) + 32;
    }

    if (unit === "kelvin") {
        return value + 273.15;
    }
}


// =============================
// FORMAT NUMBER
// =============================

function formatNumber(value) {
    const roundedValue =
        Math.round((value + Number.EPSILON) * 100) / 100;

    if (Object.is(roundedValue, -0)) {
        return "0";
    }

    return roundedValue.toLocaleString(
        undefined,
        {
            maximumFractionDigits: 2
        }
    );
}


// =============================
// VALIDATE TEMPERATURE
// =============================

function validateTemperature(value) {
    if (temperatureInput.value.trim() === "") {
        showError("Please enter a temperature value.");

        return false;
    }

    if (!Number.isFinite(value)) {
        showError("Please enter a valid number.");

        return false;
    }

    if (
        fromUnit === "celsius" &&
        value < -273.15
    ) {
        showError(
            "Celsius cannot be below absolute zero (-273.15°C)."
        );

        return false;
    }

    if (
        fromUnit === "fahrenheit" &&
        value < -459.67
    ) {
        showError(
            "Fahrenheit cannot be below absolute zero (-459.67°F)."
        );

        return false;
    }

    if (
        fromUnit === "kelvin" &&
        value < 0
    ) {
        showError(
            "Kelvin cannot be below absolute zero (0 K)."
        );

        return false;
    }

    clearError();

    return true;
}


// =============================
// CONVERT TEMPERATURE
// =============================

function convertTemperature() {
    const inputValue =
        Number(temperatureInput.value);

    if (!validateTemperature(inputValue)) {
        return;
    }

    const celsiusValue =
        convertToCelsius(
            inputValue,
            fromUnit
        );

    const convertedValue =
        convertFromCelsius(
            celsiusValue,
            toUnit
        );

    const formattedInput =
        formatNumber(inputValue);

    const formattedResult =
        formatNumber(convertedValue);

    resultNumber.textContent =
        formattedResult;

    resultSymbol.textContent =
        unitDetails[toUnit].symbol;

    resultUnitLabel.textContent =
        unitDetails[toUnit].label;

    conversionFormula.textContent =
        `${formattedInput}${unitDetails[fromUnit].symbol} ` +
        `is equal to ` +
        `${formattedResult}${unitDetails[toUnit].symbol}`;

    animateResult();
}


// =============================
// RESULT ANIMATION
// =============================

function animateResult() {
    resultPanel.classList.remove("result-animate");

    void resultPanel.offsetWidth;

    resultPanel.classList.add("result-animate");
}


// =============================
// UPDATE RESULT UNIT
// =============================

function updateResultUnit() {
    resultSymbol.textContent =
        unitDetails[toUnit].symbol;

    resultUnitLabel.textContent =
        unitDetails[toUnit].label;
}


// =============================
// SWAP UNITS
// =============================

function swapUnits() {
    const previousFromUnit = fromUnit;

    fromUnit = toUnit;
    toUnit = previousFromUnit;

    const fromButtons =
        fromUnits.querySelectorAll(".unit-btn");

    const toButtons =
        toUnits.querySelectorAll(".unit-btn");

    fromButtons.forEach((button) => {
        button.classList.toggle(
            "active",
            button.dataset.unit === fromUnit
        );
    });

    toButtons.forEach((button) => {
        button.classList.toggle(
            "active",
            button.dataset.unit === toUnit
        );
    });

    inputSymbol.textContent =
        unitDetails[fromUnit].symbol;

    updateResultUnit();

    clearError();

    if (temperatureInput.value.trim() !== "") {
        convertTemperature();
    }
}


// =============================
// RESET CONVERTER
// =============================

function resetConverter() {
    temperatureInput.value = "";

    fromUnit = "celsius";
    toUnit = "fahrenheit";

    const fromButtons =
        fromUnits.querySelectorAll(".unit-btn");

    const toButtons =
        toUnits.querySelectorAll(".unit-btn");

    fromButtons.forEach((button) => {
        button.classList.toggle(
            "active",
            button.dataset.unit === "celsius"
        );
    });

    toButtons.forEach((button) => {
        button.classList.toggle(
            "active",
            button.dataset.unit === "fahrenheit"
        );
    });

    inputSymbol.textContent = "°C";

    resultNumber.textContent = "32";
    resultSymbol.textContent = "°F";
    resultUnitLabel.textContent = "FAHRENHEIT";

    conversionFormula.textContent =
        "0°C is equal to 32°F";

    clearError();

    temperatureInput.focus();

    animateResult();
}


// =============================
// ERROR FUNCTIONS
// =============================

function showError(message) {
    errorMessage.textContent = message;

    temperatureInput.setAttribute(
        "aria-invalid",
        "true"
    );
}

function clearError() {
    errorMessage.textContent = "";

    temperatureInput.removeAttribute(
        "aria-invalid"
    );
}


// =============================
// BUTTON EVENTS
// =============================

convertBtn.addEventListener(
    "click",
    convertTemperature
);

resetBtn.addEventListener(
    "click",
    resetConverter
);

swapBtn.addEventListener(
    "click",
    swapUnits
);


// =============================
// ENTER KEY CONVERSION
// =============================

temperatureInput.addEventListener(
    "keydown",
    (event) => {
        if (event.key === "Enter") {
            convertTemperature();
        }
    }
);


// =============================
// CLEAR ERROR WHILE TYPING
// =============================

temperatureInput.addEventListener(
    "input",
    clearError
);