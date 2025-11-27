const tbody = document.getElementById("tbody");
const form = document.getElementById("form");
const cancelarBtn = document.getElementById("btn-cancelar");
const guardarBtn = document.getElementById("btn-guardar");

async function cargarEmpleados() {
  const res = await fetch("/empleados");
  const empleados = await res.json();

  tbody.innerHTML = "";
  empleados.forEach(emp => {
    tbody.innerHTML += `
      <tr>
        <td>${emp.id}</td>
        <td>${emp.nombre}</td>
        <td>${emp.apellido}</td>
        <td>${emp.trabajo}</td>
        <td>${emp.edad}</td>
        <td>${emp.salario}</td>
        <td>${emp.mail}</td>
        <td>
          <button onclick="editar(${emp.id})">Editar</button>
          <button onclick="eliminar(${emp.id})">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    nombre: nombre.value,
    apellido: apellido.value,
    trabajo: trabajo.value,
    edad: edad.value,
    salario: salario.value,
    mail: mail.value
  };

  const id = document.getElementById("id").value;

  if (id) {
    await fetch("/empleados/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  } else {
    await fetch("/empleados", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  }

  form.reset();
  cancelarBtn.style.display = "none";
  guardarBtn.textContent = "Agregar";
  cargarEmpleados();
});

async function eliminar(id) {
  await fetch("/empleados/" + id, { method: "DELETE" });
  cargarEmpleados();
}

async function editar(id) {
  const res = await fetch("/empleados");
  const empleados = await res.json();
  const emp = empleados.find(e => e.id === id);

  document.getElementById("id").value = emp.id;
  nombre.value = emp.nombre;
  apellido.value = emp.apellido;
  trabajo.value = emp.trabajo;
  edad.value = emp.edad;
  salario.value = emp.salario;
  mail.value = emp.mail;

  guardarBtn.textContent = "Actualizar";
  cancelarBtn.style.display = "inline-block";
}

cancelarBtn.onclick = () => {
  form.reset();
  document.getElementById("id").value = "";
  guardarBtn.textContent = "Agregar";
  cancelarBtn.style.display = "none";
};

cargarEmpleados();
