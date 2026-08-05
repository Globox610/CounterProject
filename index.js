let homeNumber = document.getElementById("home");
let awayNumber = document.getElementById("away");

function addPoint(index) {
    switch (index) {
        case 0:
            homeNumber.textContent = Number(homeNumber.textContent) + 1;
            break;
        case 1:
            homeNumber.textContent = Number(homeNumber.textContent) + 2;
            break;
        case 2:
            homeNumber.textContent = Number(homeNumber.textContent) + 3;
            break;
        case 3:
            awayNumber.textContent = Number(awayNumber.textContent) + 1;
            break;
        case 4:
            awayNumber.textContent = Number(awayNumber.textContent) + 2;
            break;
        case 5:
            awayNumber.textContent = Number(awayNumber.textContent) + 3;
            break;
        default:
            break;
    }
}

function reset() {
    homeNumber.textContent = 0;
    awayNumber.textContent = 0;
}