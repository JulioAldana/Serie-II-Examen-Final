document.getElementById('btn').addEventListener('click', function () {
    // 1. leer valores
    var p = Number(document.getElementById('precio').value);
    var d = Number(document.getElementById('porcentaje').value);

    // 2. calcular descuento y precio final
    var descuento = (p * d) / 100;
    var final = p - descuento;

    // 3. mostrar mensajes
    document.getElementById('resultado1').textContent = 'Nuevo precio Q ' + final;
    document.getElementById('resultado2').textContent = 'Descuento aplicado Q ' + descuento;
});