const ingresos = [
  new Ingreso("Salario", 20000),
  new Ingreso("Venta auto", 50000),
];

const egresos = [
  new Egreso("Renta", 4000),
  new Egreso("Ropa", 800),
];

const cargarApp = () => {
  cargarCabecero();
  cargarIngresos();
  cargarEgresos();
};

const totalIngresos = () => {
  let total = 0;
  for (let ingreso of ingresos) {
    total += ingreso.valor;
  }
  return total;
};

const totalEgresos = () => {
  let total = 0;
  for (let egreso of egresos) {
    total += egreso.valor;
  }
  return total;
};

const formatoMoneda = (valor) => {
  return valor.toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
  });
};

const formatoPorcentaje = (valor) => {
  return valor.toLocaleString("es-MX", {
    style: "percent",
    minimumFractionDigits: 2,
  });
};

const cargarCabecero = () => {
  let presupuesto = totalIngresos() - totalEgresos();
  let porcentajeEgreso = totalEgresos() / totalIngresos();

  document.getElementById("presupuesto").innerHTML = formatoMoneda(presupuesto);
  document.getElementById("porcentaje").innerHTML = formatoPorcentaje(porcentajeEgreso);
  document.getElementById("ingresos").innerHTML = formatoMoneda(totalIngresos());
  document.getElementById("egresos").innerHTML = formatoMoneda(totalEgresos());
};

const crearEgresoHTML = (egreso) => {
  let egresoHTML = `
    <div class="elemento limpiarEstilos">
      <div class="elemento_descripcion">${egreso.descripcion}</div>
      <div class="derecha limpiarEstilos">
        <div class="elemento_valor">${formatoMoneda(egreso.valor)}</div>
        <div class="elemento_porcentaje">${formatoPorcentaje(egreso.valor / totalEgresos())}</div>
        <div class="elemento_eliminar">
          <button class="elemento_eliminar_btn" onclick="eliminarEgreso(${egreso.id})">
            <ion-icon name="close-circle-outline"></ion-icon>
          </button>
        </div>
      </div>
    </div>
  `;
  return egresoHTML;
};
// Esta función genera el HTML para mostrar cada ingreso en pantalla se copio igual que egresos 
const crearIngresoHTML = (ingreso) => {
  let ingresoHTML = `
    <div class="elemento limpiarEstilos">
      <div class="elemento_descripcion">${ingreso.descripcion}</div>
      <div class="derecha limpiarEstilos">
        <div class="elemento_valor">${formatoMoneda(ingreso.valor)}</div>
        <div class="elemento_eliminar">
          <button class="elemento_eliminar_btn" onclick="eliminarIngreso(${ingreso.id})">
            <ion-icon name="close-circle-outline"></ion-icon>
          </button>
        </div>
      </div>
    </div>
  `;
  return ingresoHTML;
};

const eliminarEgreso = (id) => {
  let indiceEliminar = egresos.findIndex(egreso => egreso.id === id);
  egresos.splice(indiceEliminar, 1);
  cargarCabecero();
  cargarEgresos();
};
const eliminarIngreso = (id) => {
  let indiceEliminar = ingresos.findIndex(ingreso => ingreso.id === id);
  ingresos.splice(indiceEliminar, 1);
  cargarCabecero();
  cargarIngresos();
};
// Esta función genera el HTML de todos los egresos y lo inserta en la página
const cargarEgresos = () => {
  let egresosHTML = ""; // Aquí se acumula el HTML de cada egreso

  // Recorremos el arreglo de egresos y generamos su HTML
  for (let egreso of egresos) {
    egresosHTML += crearEgresoHTML(egreso); // Usamos la función que crea el HTML individual
  }

  // Insertamos el HTML generado en el contenedor de egresos
  document.getElementById("lista-egresos").innerHTML = egresosHTML;
};
const cargarIngresos = () => {
  let ingresosHTML = "";
  for (let ingreso of ingresos) {
    ingresosHTML += crearIngresoHTML(ingreso);
  }
  document.getElementById("lista-ingresos").innerHTML = ingresosHTML;
};
const agregarDato = () => {
  let forma = document.forms["forma"];// "+" o "-"
  let tipo = forma["tipo"].value;
  let descripcion = forma["descripcion"].value;
  let valor = parseFloat(forma["valor"].value);

  // Validamos que haya descripción y valor
  if (descripcion !== "" && !isNaN(valor)) {
    if (tipo === "ingreso") {
      ingresos.push(new Ingreso(descripcion, valor));
      cargarIngresos();
    } else if (tipo === "egreso") {
      egresos.push(new Egreso(descripcion, valor));
      cargarEgresos();
    }
    cargarCabecero(); // Actualiza los totales
    forma.reset(); // Limpia el formulario
  }
};