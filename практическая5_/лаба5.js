function runTask1() {
    let n = Number(document.getElementById("mushrooms-input").value);
    let absN = Math.abs(n) % 100;
    let lastDigit = absN % 10;
    let word = "грибов";

    if (absN > 10 && absN < 20) {
        word = "грибов";
    } else if (lastDigit === 1) {
        word = "гриб";
    } else if (lastDigit >= 2 && lastDigit <= 4) {
        word = "гриба";
    }

    let output = `${n} ${word}`;
    console.log(output);
    document.getElementById("res-1").textContent = "Результат: " + output;
}

function runTask2() {
    let raw = document.getElementById("array-input").value;
    let arr = raw.split(',').map(item => Number(item.trim())).filter(item => !isNaN(item));

    let lastNegativeCosIndex = -1;
    for (let i = 0; i < arr.length; i++) {
        if (Math.cos(arr[i]) < 0) {
            lastNegativeCosIndex = i;
        }
    }

    let sumPartA = 0;
    if (lastNegativeCosIndex !== -1) {
        for (let i = 0; i <= lastNegativeCosIndex; i++) {
            sumPartA += arr[i];
        }
    }

    let filteredArr = arr.filter(function(num) {
        let intPart = Math.floor(Math.abs(num));
        let digits = String(intPart).split('');
        let digitSum = digits.reduce(function(acc, d) {
            return acc + Number(d);
        }, 0);
        return digitSum % 2 === 0;
    });

    document.getElementById("res-2").innerHTML =
        `<b>Часть А (сумма):</b> ${sumPartA.toFixed(4)}<br>` +
        `<b>Часть Б (после удаления):</b> [${filteredArr.join(', ')}]`;
}

function runTask4() {
    let word = document.getElementById("word-input").value.trim();
    let cleanWord = word.toLowerCase();
    let reversedWord = cleanWord.split('').reverse().join('');

    let output = (cleanWord !== "" && cleanWord === reversedWord)
        ? `Слово «${word}» — палиндром`
        : `Слово «${word}» — не палиндром`;

    document.getElementById("res-4").textContent = output;
}

window.onload = function() {
    runTask1();
    runTask2();
    runTask4();
};
