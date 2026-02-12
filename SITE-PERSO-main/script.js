/* EFFET MATRIX */
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "01⌬⟁⟊⌁⟡";
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = Array.from({ length: columns }).fill(1);

function drawMatrix() {
    ctx.fillStyle = "rgba(5, 7, 12, 0.1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff9c";
    ctx.font = fontSize + "px monospace";

    drops.forEach((y, i) => {
        const text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(text, i * fontSize, y * fontSize);

        if (y * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    });
}

setInterval(drawMatrix, 50);


/* TIMELINE */
const timeline = document.getElementById("timeline");
if (timeline) {
    // Créer un seul bloc contenant toutes les années
    const timelineContent = `
        <div class="editable-box">
            <h3>2025-2026</h3>
            <p>Fin de la première année du BTS SIO en option SLAM (Aménagement d'étude sur 3 ans)</p></br></br>
            <h3>2024-2025</h3>
            <p>Première année de Brevet Technicien Supérieur (BTS) en Service informatique de l'organisation (SIO) en option Solution Logicielle et Application Mobile (SLAM)</p></br></br>
            <h3>2023-2024</h3>
            <p>Première année du Bachelor Universitaire et technologie (BUT) Réseaux et télécommunication à Sophia Antipolis au campus Sophiatech de Nice Côte d'Azur</p></br></br>
            <h3>2022-2023</h3>
            <p>Terminale Science et technologie de l'industrie et developpement durable (STI2D) avec option Système informatique numérique (SIN) au lycée Albert Camus</p></br></br>
            <h3>2021-2022</h3>
            <p>Première Science et technologie de l'industrie et developpement durable (STI2D) au lycée Albert Camus</p>   
        </div>
    `;
    timeline.innerHTML = timelineContent; // insère tout d’un coup
}



