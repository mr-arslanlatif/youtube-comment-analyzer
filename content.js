function getVideoId() {
    return new URL(window.location.href)
        .searchParams.get("v");
}

function createPanel() {

    const panel = document.createElement("div");

    panel.id = "yt-analyzer";

    panel.innerHTML = `
        <h2>YouTube Analyzer</h2>
        <p><strong>Video ID:</strong> ${getVideoId()}</p>
        <p><strong>Status:</strong> Ready</p>
    `;

    document.body.appendChild(panel);
}

createPanel();