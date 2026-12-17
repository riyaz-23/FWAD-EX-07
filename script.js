const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');

// Function to clear the entire canvas
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Function to draw all pre-built shapes automatically
function drawAllShapes() {
    clearCanvas();

    // 1. Draw Circular Face using arc()
    ctx.beginPath();
    ctx.arc(200, 225, 100, 0, Math.PI * 2); // x, y, radius, startAngle, endAngle
    ctx.fillStyle = '#fde047'; // Warm yellow
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ca8a04';
    ctx.stroke();

    // Left Eye
    ctx.beginPath();
    ctx.arc(165, 195, 14, 0, Math.PI * 2);
    ctx.fillStyle = '#1e293b';
    ctx.fill();

    // Right Eye
    ctx.beginPath();
    ctx.arc(235, 195, 14, 0, Math.PI * 2);
    ctx.fillStyle = '#1e293b';
    ctx.fill();

    // Smile (half circle arc)
    ctx.beginPath();
    ctx.arc(200, 230, 55, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#1e293b';
    ctx.stroke();

    // 2. Draw a Rectangle
    ctx.fillStyle = '#3b82f6'; // Blue
    ctx.fillRect(380, 100, 130, 90);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#1d4ed8';
    ctx.strokeRect(380, 100, 130, 90);

    // 3. Draw a Triangle using path methods
    ctx.beginPath();
    ctx.moveTo(600, 100); // Top vertex
    ctx.lineTo(540, 190); // Bottom-left vertex
    ctx.lineTo(660, 190); // Bottom-right vertex
    ctx.closePath();
    ctx.fillStyle = '#10b981'; // Green
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#047857';
    ctx.stroke();

    // 4. Draw a Line
    ctx.beginPath();
    ctx.moveTo(380, 240);
    ctx.lineTo(660, 240);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ef4444'; // Red
    ctx.stroke();

    // 5. Draw a Rounded-Style / Concentric Circle
    ctx.beginPath();
    ctx.arc(445, 325, 45, 0, Math.PI * 2);
    ctx.fillStyle = '#a855f7'; // Purple
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#7e22ce';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(445, 325, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#f3e8ff';
    ctx.fill();

    // 6. Add Text Labels
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 16px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Face (arc)', 200, 360);
    ctx.fillText('Rectangle', 445, 85);
    ctx.fillText('Triangle', 600, 85);
    ctx.fillText('Line', 520, 265);
    ctx.fillText('Concentric Circle', 445, 395);
}

// Optional Bonus: Freehand drawing with the mouse
let isDrawing = false;

canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
});

canvas.addEventListener('mousemove', (e) => {
    if (!isDrawing) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#0f172a';
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
});

canvas.addEventListener('mouseup', () => {
    isDrawing = false;
});

canvas.addEventListener('mouseleave', () => {
    isDrawing = false;
});

// Automatically draw the shapes when the page loads
window.onload = drawAllShapes;
