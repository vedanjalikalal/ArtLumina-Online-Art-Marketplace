document.getElementById("compressBtn").addEventListener("click", async () => {
    const prompt = document.getElementById("prompt").value.trim();
    const resultDiv = document.getElementById("result");

    if (!prompt) {
        resultDiv.innerText = "Please enter some text to optimize.";
        return;
    }

    resultDiv.innerText = "Optimizing...";

    try {
        const response = await fetch("http://127.0.0.1:5000/optimize", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: prompt })
        });

        if (!response.ok) throw new Error("Server error. Make sure Flask is running.");

        const data = await response.json();
        resultDiv.innerHTML = `
            <strong>Optimized Prompt:</strong><br>
            <div>${data.compressed_prompt}</div>
            <p>Tokens: ${data.origin_tokens} → ${data.compressed_tokens} | Saved: ${data.origin_tokens - data.compressed_tokens}</p>
            <p>Energy Saved: ${data.energy_saved}</p>
            <p>Water Saved: ${data.water_saved}</p>
        `;
    } catch (err) {
        resultDiv.innerText = "Error: " + err.message;
    }
});

// Open the Flask dashboard in a new tab
document.getElementById("dashboardBtn").addEventListener("click", () => {
    chrome.tabs.create({ url: "http://127.0.0.1:5000/dashboard" });
});
