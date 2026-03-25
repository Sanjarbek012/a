function check() {
    let temp = document.getElementById("temp").value;
    let rain = document.getElementById("rain").checked;
    let gym = document.getElementById("gym").checked;

    console.log("Harorat:", temp);
    console.log("Yomg‘ir:", rain);
    console.log("Zal:", gym);

    let result = document.getElementById("result");

    if (temp >= 5 && temp <= 30) {
        if (!rain || (rain && gym)) {
            result.innerText = "HA";
            result.style.color = "green";
        } else {
            result.innerText = "YO‘Q";
            result.style.color = "red";
        }
    } else {
        result.innerText = "YO‘Q";
        result.style.color = "red";
    }
}