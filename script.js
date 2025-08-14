const figuraSelect = document.getElementById("figura");
const inputsDiv = document.getElementById("inputs");
const resultadoDiv = document.getElementById("resultado");

// Funciones para calcular áreas
function areaRectangulo(base, altura) {
    return base * altura;
}

function areaTriangulo(base, altura) {
    return (base * altura) / 2;
}

function areaCirculo(radio) {
    return Math.PI * radio * radio;
}

// Mostrar inputs según figura
function mostrarInputs() {
    const tipo = figuraSelect.value;
    inputsDiv.innerHTML = "";

    if(tipo === "rectangulo" || tipo === "triangulo") {
        inputsDiv.innerHTML = `
            <input type="number" id="base" placeholder="Base">
            <input type="number" id="altura" placeholder="Altura">
        `;
    } else if(tipo === "circulo") {
        inputsDiv.innerHTML = `<input type="number" id="radio" placeholder="Radio">`;
    }
}

// Inicializar inputs
mostrarInputs();
figuraSelect.addEventListener("change", mostrarInputs);

// Calcular área
document.getElementById("calcular").addEventListener("click", () => {
    const tipo = figuraSelect.value;
    let area = 0;

    if(tipo === "rectangulo" || tipo === "triangulo") {
        const base = parseFloat(document.getElementById("base").value);
        const altura = parseFloat(document.getElementById("altura").value);
        if(isNaN(base) || isNaN(altura) || base <= 0 || altura <= 0){
            alert("Ingresa valores positivos válidos");
            return;
        }
        area = tipo === "rectangulo" ? areaRectangulo(base, altura) : areaTriangulo(base, altura);
    } else if(tipo === "circulo") {
        const radio = parseFloat(document.getElementById("radio").value);
        if(isNaN(radio) || radio <= 0){
            alert("Ingresa un valor positivo para el radio");
            return;
        }
        area = areaCirculo(radio);
    }

    resultadoDiv.textContent = `Área de ${tipo}: ${area.toFixed(2)}`;
});
