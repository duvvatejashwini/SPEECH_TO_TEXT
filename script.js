const output = document.getElementById("output");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();

recognition.continuous = true;
recognition.lang = "en-US";

recognition.onresult = function (event) {
    let transcript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
    }
    output.value += transcript;
};

function startRecording() {
    recognition.start();
}

function stopRecording() {
    recognition.stop();
}

function clearText() {
    output.value = "";
}
