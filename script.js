let chart;

function calcularAhorro() {
  let consumo = parseFloat(document.getElementById("consumo").value);
  let precio = parseFloat(document.getElementById("precio").value);
  let ahorro = parseFloat(document.getElementById("pack").value);

  if (isNaN(consumo) || isNaN(precio)) {
    document.getElementById("resultado").innerHTML = "Por favor completa todos los campos.";
    return;
  }

  let costoTradicional = consumo * precio;
  let costoDomotica = costoTradicional * (1 - ahorro);
  let ahorroTotal = costoTradicional - costoDomotica;

  document.getElementById("resultado").innerHTML = `
    <p>Costo tradicional: ARS ${costoTradicional.toFixed(2)}</p>
    <p>Costo con domótica: ARS ${costoDomotica.toFixed(2)}</p>
    <p style="color:green;">Ahorro estimado: ARS ${ahorroTotal.toFixed(2)} al mes</p>
  `;

  // Crear o actualizar gráfico
  const ctx = document.getElementById('grafico').getContext('2d');
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Tradicional', 'Domótica'],
      datasets: [{
        label: 'Costo mensual (ARS)',
        data: [costoTradicional, costoDomotica],
        backgroundColor: ['#e74c3c', '#27ae60']
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: { enabled: true }
      }
    }
  });
}