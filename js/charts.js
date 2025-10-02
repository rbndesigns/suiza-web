/*global $, document, Chart */

/**
 * Función para generar el gráfico de barras
 */
function cargaGraficoBarras() {
    var datos = {
        labels: ["Gasolina", "Diesel", "Híbrido", "100% Eléctrico"],
        datasets: [
            {
                label: "%",
                backgroundColor: "black",
                data: [25, 45, 10, 30]
            },
        ],
    };
    var grafico = $("#barras");
    new Chart(grafico, {
        type: "bar",
        data: datos,
    });
}


$(document).ready(function () {
    "use strict";
    cargaGraficoBarras();
});
