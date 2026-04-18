let currentScenarios = [];

const runBtn = document.getElementById('runBtn');
const yearsInput = document.getElementById('years');
const yearsValue = document.getElementById('yearsValue');

yearsInput.addEventListener('input', () => {
    yearsValue.textContent = `${yearsInput.value} años`;
});

function drawNativeChart(allScenarios, years) {
    const canvas = document.getElementById('mainChart');
    const ctx = canvas.getContext('2d');
    
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;

    ctx.clearRect(0, 0, width, height);

    const allValues = allScenarios.slice(0, 50).flat();
    const maxValue = Math.max(...allValues);
    const minValue = Math.min(...allValues);

    ctx.strokeStyle = '#334155';
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    allScenarios.slice(0, 50).forEach(path => {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.lineWidth = 1;

        path.forEach((val, i) => {
            const x = padding + (i / years) * (width - 2 * padding);
            const y = (height - padding) - ((val - minValue) / (maxValue - minValue)) * (height - 2 * padding);
            
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();
    });
}

runBtn.addEventListener('click', () => {
    const capital = parseFloat(document.getElementById('initialAmount').value);
    const años = parseInt(document.getElementById('years').value);
    const retorno = parseFloat(document.getElementById('expectedReturn').value) / 100;
    const riesgo = parseFloat(document.getElementById('volatility').value) / 100;

    const resultados = runMonteCarlo(capital, años, retorno, riesgo, 1000);
    const finales = resultados.map(p => p[años]).sort((a, b) => a - b);
    
    const format = (v) => `$${v.toLocaleString(undefined, {maximumFractionDigits:0})}`;
    document.getElementById('p10Value').textContent = format(finales[100]);
    document.getElementById('p50Value').textContent = format(finales[500]);
    document.getElementById('p90Value').textContent = format(finales[900]);

    drawNativeChart(resultados, años);
});

yearsInput.addEventListener('input', () => {
    yearsValue.textContent = `${yearsInput.value} years`; // Cambiado de 'años' a 'years'
});
