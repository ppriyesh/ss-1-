function calculateScore() {
    const followers = parseInt(document.getElementById("followers").value) || 0;
    const engagement = parseFloat(document.getElementById("engagement").value) || 0;
    const posts = parseInt(document.getElementById("posts").value) || 0;
    const niche = document.getElementById("niche").value;
    const quality = parseInt(document.getElementById("quality").value) || 1;
    const verified = document.getElementById("verified").checked;
  
    let score = 0;
    score += Math.min(Math.log10(followers + 1) * 40, 300);
    score += Math.min((engagement / 10) * 400, 400);
    score += Math.min(posts * 10, 200);
    score += niche === "High" ? 100 : niche === "Medium" ? 50 : 20;
    score += quality * 10;
    if (verified) score += 50;
    score = Math.min(score, 1000);
  
    let tier = "";
    if (score < 200) tier = "Nano";
    else if (score < 450) tier = "Micro";
    else if (score < 750) tier = "Pro";
    else tier = "Elite";
  
    const resultDiv = document.getElementById("result");
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
      Your CREDIFY Score: ${Math.round(score)} / 1000<br>
      Tier: <strong>${tier}</strong>
    `;
  }
  