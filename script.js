let goals = [10000, 8000, 6000];
let raised = [4000, 2500, 1500];

function updateUI() {
    for (let i = 0; i < 3; i++) {
        document.getElementById("amt" + (i + 1)).innerHTML =
            "Raised: ₹" + raised[i];

        let percent = (raised[i] / goals[i]) * 100;
        document.getElementById("bar" + (i + 1)).style.width =
            percent + "%";
    }
}

function donate(n) {
    let val = document.getElementById("don" + n).value;

    if (val > 0) {
        raised[n - 1] += Number(val);
        updateUI();
    } else {
        alert("Enter valid amount");
    }
}

updateUI();