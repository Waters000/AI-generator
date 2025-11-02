document.getElementById("songForm").addEventListener("submit", async (e) => {
    e.preventDefault();
  
    const name = document.getElementById("name").value;
    const mood = document.getElementById("mood").value;
    const genre = document.getElementById("genre").value;
    const output = document.getElementById("output");
  
    output.textContent = "Generating your song... 🎶";
  
    try {
      const response = await fetch("https://your-netlify-site.netlify.app/.netlify/functions/song", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, mood, genre })
      });
  
      const data = await response.json();
      output.textContent = data.song || "Error: no song generated.";
    } catch (err) {
      console.error(err);
      output.textContent = "Something went wrong.";
    }
  });
  