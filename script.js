const generateBtn = document.getElementById('generate-btn');
const promptInput = document.getElementById('prompt');
const resultArea = document.getElementById('result-area');
const statusText = document.getElementById('status-text');

const API_KEY = 'sk-YQZOxSxz0M5iH3KYu9rqMxAaYDkw40gZKqukZohQOmCPjLP5'; 

generateBtn.addEventListener('click', async () => {
    const prompt = promptInput.value;
    
    if (!prompt) {
        alert("Please enter a prompt!");
        return;
    }

    statusText.innerText = "Generating your AI image... (this takes 10-20 seconds)";
    resultArea.innerHTML = ''; 

    try {
        const response = await fetch(
            "https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": `Bearer ${API_KEY}`,
                },
                body: JSON.stringify({
                    text_prompts: [
                        {
                            text: prompt,
                            weight: 1
                        }
                    ],
                    cfg_scale: 7,
                    height: 1024,
                    width: 1024,
                    steps: 30,
                    samples: 1,
                }),
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Stability AI Error:", errorData);
            throw new Error(errorData.message || "Failed to generate image. Check console.");
        }

        const data = await response.json();
        const base64Image = data.artifacts[0].base64;
        
        resultArea.innerHTML = `<img src="data:image/png;base64,${base64Image}" alt="AI Generated Image">`;
        statusText.innerText = "Done!";

    } catch (error) {
        console.error("Full Error Info:", error);
        statusText.innerText = "Error: " + error.message;
    }
});