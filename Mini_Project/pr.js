function Message() {
    let name = document.getElementById("nameInput").value;

    if (name === "") {
        document.getElementById("message").innerText = "Моля, въведете име";
    } else {
        document.getElementById("message").innerText = "Здравей, " + name;
    }
}

function Panel() {
    document.getElementById("panel").style.display = "block";
}

function hidePanel() {
    document.getElementById("panel").style.display = "none";
}

function changeLayer() {
    let text = document.getElementById("layer").innerText;

    if (text === "Layer: Cities") {
        document.getElementById("layer").innerText = "Layer: Rivers";
    } else {
        document.getElementById("layer").innerText = "Layer: Cities";
    }
}