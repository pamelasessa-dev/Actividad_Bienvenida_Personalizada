
const lista = [
  
    {
    nombre: "Croissants",
    ingredientes: "500g harina \n 200g manteca \n 25g levadura fresca \n 250ml leche tibia \n 50g azúcar",
    preparacion: "1. Hacer una masa con harina, levadura, leche, azúcar y huevo.\n2. Estirar, colocar la manteca y doblar en tres. Repetir 3 veces. \n3. Cortar triángulos, enrollar y dejar leudar. \n4. Hornear 15 min a 180 °C. Pintar con almíbar.",
    imagen: "img/medialuna.png",
  },
  
  {
    nombre: "Margaritas",
    ingredientes: "500g harina \n 100g azúcar \n 100g manteca \n 2 huevos \n 25g levadura fresca \n 200ml leche tibia \n Crema pastelera para decorar",
    preparacion: "1. Disolver la levadura en la leche con una cucharadita de azúcar. \n2. Mezclar harina, azúcar, manteca, huevos y la levadura. Amasar. \n3. Dejar leudar 1 hora. \n4. Formar bollitos, aplastarlos y hacer un huequito al centro. \n5. Poner crema pastelera y hornear 15 min a 180 °C.",
    imagen: "img/margarita.png",
  },
  
  {
    nombre: "Vigilante",
    ingredientes: "500 g masa de hojaldre o de grasa \n Azúcar común o gruesa \n Opcional: crema pastelera o dulce de membrillo",
    preparacion: "1. Estirar la masa y cortar rectángulos alargados. \n2. Colocar relleno si se desea. \n3. Espolvorear azúcar por encima. \n4. Hornear 15 a 20 min a 180 °C hasta dorar.",
    imagen: "img/vigilantes.png",
  },

];

const contenedor = document.getElementById("contenedorReceta");


const botones = [
  { id: "encuadreMargarita", nombre: "Margaritas" },
  { id: "encuadreCroissant", nombre: "Croissants" },
  { id: "encuadreVigilante", nombre: "Vigilante" },
];

  function mostrarReceta(nombre) {
        const receta = lista.find(r => r.nombre === nombre); 
        if (!receta) return;

        contenedor.innerHTML = `
        <h2>${receta.nombre}</h2>
        <img src="${receta.imagen}" alt="${receta.nombre}">
        <p><strong>Ingredientes:</strong> ${receta.ingredientes}</p>
        <p><strong>Preparación:</strong> ${receta.preparacion}</p>
        `;
}

botones.forEach((btn) => {
  const boton = document.getElementById(btn.id);
  boton.addEventListener("click", () => mostrarReceta(btn.nombre));
});