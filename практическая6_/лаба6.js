const form = document.getElementById("car-form");
const conditionInput = document.getElementById("condition");
const condVal = document.getElementById("cond-val");
const resultBox = document.getElementById("result-box");
const btnReset = document.getElementById("btn-reset");

conditionInput.addEventListener("input", function () {
    condVal.textContent = this.value;
});

function clearErrors() {
    const errors = document.querySelectorAll(".error-text");
    errors.forEach((span) => {
        span.parentElement.classList.remove("error");
        span.remove();
    });
}

function showError(field, message) {
    const span = document.createElement("span");
    span.className = "error-text";
    span.innerText = message;
    field.insertAdjacentElement("afterend", span);
    field.parentElement.classList.add("error");
}

btnReset.addEventListener("click", function () {
    clearErrors();
    condVal.textContent = "8";
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();
    resultBox.style.display = "none";

    let hasError = false;

    const brandInput = document.getElementById("brand");
    const modelInput = document.getElementById("model");
    const yearInput = document.getElementById("year");
    const mileageInput = document.getElementById("mileage");
    const bodyTypeInput = document.getElementById("body-type");
    const vinInput = document.getElementById("vin");
    const regDateInput = document.getElementById("reg-date");
    const carColorInput = document.getElementById("car-color");
    const photosInput = document.getElementById("photos");
    const descriptionInput = document.getElementById("description");
    const priceInput = document.getElementById("price");
    const phoneInput = document.getElementById("phone");

    if (brandInput.value.trim() === "") {
        showError(brandInput, "Укажите марку автомобиля");
        hasError = true;
    }

    if (modelInput.value.trim() === "") {
        showError(modelInput, "Укажите модель автомобиля");
        hasError = true;
    }

    const yearVal = yearInput.value.trim();
    if (yearVal === "") {
        showError(yearInput, "Заполните год выпуска");
        hasError = true;
    } else if (Number(yearVal) < 1950 || Number(yearVal) > 2026 || !Number.isInteger(Number(yearVal))) {
        showError(yearInput, "Год должен быть целым числом от 1950 до 2026");
        hasError = true;
    }

    const mileageVal = mileageInput.value.trim();
    if (mileageVal === "") {
        showError(mileageInput, "Укажите пробег автомобиля");
        hasError = true;
    } else if (Number(mileageVal) < 0) {
        showError(mileageInput, "Пробег не может быть отрицательным");
        hasError = true;
    }

    const vinVal = vinInput.value.trim().toUpperCase();
    if (vinVal !== "") {
        const vinRegex = /^[A-HJ-NPR-Z0-9]{17}$/;
        if (!vinRegex.test(vinVal)) {
            showError(vinInput, "VIN должен содержать ровно 17 латинских букв и цифр (без I, O, Q)");
            hasError = true;
        }
    }

    if (regDateInput.value !== "") {
        const selectedDate = new Date(regDateInput.value);
        const today = new Date();
        if (selectedDate > today) {
            showError(regDateInput, "Дата постановки на учёт не может быть в будущем");
            hasError = true;
        }
    }

    if (photosInput.files.length === 0) {
        showError(photosInput, "Прикрепите хотя бы одну фотографию автомобиля");
        hasError = true;
    }

    const priceVal = priceInput.value.trim();
    if (priceVal === "") {
        showError(priceInput, "Укажите цену автомобиля");
        hasError = true;
    } else if (Number(priceVal) < 10000) {
        showError(priceInput, "Минимальная цена автомобиля — 10 000 ₽");
        hasError = true;
    }

    const phoneVal = phoneInput.value.trim();
    const phoneDigits = phoneVal.replace(/\D/g, "");
    if (phoneVal === "") {
        showError(phoneInput, "Введите номер телефона");
        hasError = true;
    } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        showError(phoneInput, "Введите корректный номер телефона (от 10 до 15 цифр)");
        hasError = true;
    }

    if (!hasError) {
        const selectedEngine = document.querySelector('input[name="engine"]:checked').value;
        const selectedTransmission = document.querySelector('input[name="transmission"]:checked').value;

        const checkedOptions = Array.from(document.querySelectorAll('input[name="opt"]:checked')).map(cb => cb.value);
        const optionsText = checkedOptions.length > 0 ? checkedOptions.join(", ") : "Не выбраны";

        const fileNames = Array.from(photosInput.files).map(f => f.name).join(", ");
        const descText = descriptionInput.value.trim() !== "" ? descriptionInput.value.trim() : "Без описания";
        const vinDisplay = vinVal !== "" ? vinVal : "Не указан";
        const dateDisplay = regDateInput.value !== "" ? regDateInput.value : "Не указана";

        resultBox.innerHTML = `
            <h3>Объявление успешно опубликовано!</h3>
            <b>Автомобиль:</b> ${brandInput.value.trim()} ${modelInput.value.trim()} (${yearVal} г.)<br>
            <b>Пробег:</b> ${Number(mileageVal).toLocaleString("ru-RU")} км<br>
            <b>Тип кузова:</b> ${bodyTypeInput.value}<br>
            <b>VIN-номер:</b> ${vinDisplay}<br>
            <b>Дата постановки на учёт:</b> ${dateDisplay}<br>
            <b>Цвет кузова:</b> <span style="display:inline-block;width:14px;height:14px;background:${carColorInput.value};vertical-align:middle;border:1px solid #000;"></span> ${carColorInput.value}<br>
            <b>Двигатель и КПП:</b> ${selectedEngine}, ${selectedTransmission}<br>
            <b>Состояние авто:</b> ${conditionInput.value} из 10<br>
            <b>Дополнительные опции:</b> ${optionsText}<br>
            <b>Описание:</b> ${descText}<br>
            <b>Загруженные фото:</b> ${fileNames}<br>
            <b>Цена:</b> ${Number(priceVal).toLocaleString("ru-RU")} ₽<br>
            <b>Телефон продавца:</b> ${phoneVal}
        `;
        resultBox.style.display = "block";

        this.reset();
        condVal.textContent = "8";
    }
});
