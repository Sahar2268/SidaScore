
// گرفتن عناصر بر اساس کلاس
function GetScoreByClassName(name) {
    return document.getElementsByClassName(name);
}

// بررسی معتبر بودن نمره
function IsValidScore(val) {
    return (val >= 0 && val <= 20) || val === 97 || val === 98;
}

// بررسی فعال بودن همه select ها
function IsEnableScoreExists(selectElements) {
    return Array.prototype.every.call(
        selectElements,
        (item) => item.disabled === false
    );
}

// گرفتن مقادیر نمرات از input ها
function GetScoresValueFromInputsAsArray(inputs) {
    const final_scores = [];
    const alertMsg = "یکی از نمرات وارد شده معتبر نیست";
    for (let index = 0; index < inputs.length; index++) {
        const current_score = inputs[index].value.replace("/", ".");
        const score = parseFloat(current_score);
        if (IsValidScore(score)) {
            final_scores.push(score);
        } else {
            alert(alertMsg);
        }
    }
    return final_scores;
}

// محاسبه نمرات و آمار
function BasicCalculateScore(scores_elements) {
    const absent_97_count = scores_elements.filter((s) => s === 97).length;
    const normal_score = scores_elements.filter((s) => s >= 0 && s <= 20);
    const normal_score_count = normal_score.length;
    const pass_score_counter = normal_score.filter((s) => s >= 10).length;
    const sum = normal_score.reduce((a, b) => a + b, 0);
    const avg = normal_score_count > 0 ? sum / normal_score_count : 0;
    const pass_percent = normal_score_count > 0 ? (pass_score_counter / normal_score_count) * 100 : 0;

    return `تعداد شرکت کننده : ${normal_score_count}    تعداد قبولی : ${pass_score_counter}    تعداد غائبین موجه : ${absent_97_count}    جمع نمرات : ${sum}    میانگین نمرات : ${avg.toFixed(2)}    درصد قبولی : ${pass_percent.toFixed(2)}`;
}

// شروع برنامه
function SidaStartApp() {
    const nimeh1 = "nimeh1";
    const mostmar1 = "mostamar1";
    const nimeh2 = "nimeh2";
    const mostmar2 = "mostamar2";

    const nimeh1_inputs = GetScoreByClassName(nimeh1);
    if (nimeh1_inputs.length > 0) {
        const mostmar1_inputs = GetScoreByClassName(mostmar1);
        ShowResult(mostmar1_inputs, nimeh1_inputs);
    } else {
        const mostmar2_inputs = GetScoreByClassName(mostmar2);
        const nimeh2_inputs = GetScoreByClassName(nimeh2);
        ShowResult(mostmar2_inputs, nimeh2_inputs);
    }
}

// نمایش نتایج
function ShowResult(mostmar_inputs, nimeh_inputs) {
    const nimeh_scores = GetScoresValueFromInputsAsArray(nimeh_inputs);

    if (mostmar_inputs.length === 0) {
        let nimeh_msg = BasicCalculateScore(nimeh_scores);
        alert("نمرات پایانی :\n" + nimeh_msg);
    } else {
        const mostamar_scores = GetScoresValueFromInputsAsArray(mostmar_inputs);
        let mostamar_msg = BasicCalculateScore(mostamar_scores);
        let nimeh_msg = BasicCalculateScore(nimeh_scores);
        alert("نمرات مستمر : " + mostamar_msg + "\nنمرات پایانی : " + nimeh_msg);
    }
}

// اجرای برنامه
SidaStartApp();
