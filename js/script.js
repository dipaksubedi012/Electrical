function showDateTime() {

    let now = new Date();

    let date = now.toLocaleDateString();
    let time = now.toLocaleTimeString();

    document.getElementById("date").innerHTML =
        "Date: " + date;

    document.getElementById("time").innerHTML =
        "Time: " + time;
}

showDateTime();

setInterval(showDateTime, 1000);