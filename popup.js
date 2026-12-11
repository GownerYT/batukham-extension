function app() {
    const root = document.getElementById("app");
    const button = dreamyButton()

    button.onclick = playAudio;

    root.append(button);
}

function dreamyButton() {
    const button = document.createElement("img");

    button.src = "./assets/Dreamybull icon.png";
    button.id = "dreamy";

    return button;
}

function playAudio () {
    let audio = new Audio("./assets/Ambatukam.mp3");

    audio.play();
    console.log("audio is being played...");
}

app();