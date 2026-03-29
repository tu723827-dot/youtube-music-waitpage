let time = 10;
let progress = 0;

let countdown = setInterval(() => {
    time--;
    progress += 10;

    document.getElementById("time").innerText = time;
    document.getElementById("progress").style.width = progress + "%";

    if (time <= 0) {
        clearInterval(countdown);
        document.querySelector("h2").innerText = "✅ 已恢復服務！";
    }
}, 1000);

function refreshPage() {
    location.reload();
}