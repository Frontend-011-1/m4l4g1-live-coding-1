// 1. Definir e invocar una función
// 1.1 definir
function saludar() {
  console.log('Hola');
}
// 1.2 invocar (no olvidar paréntesis!)
saludar();

// 2. Función reutilizable
function saludarPersona(nombre) {
  console.log('Hola ' + nombre);
}

saludarPersona('Juan');
saludarPersona('Ana');
saludarPersona('María'); // saludarJuan() saludarAna()

// 3. Cómo usar una función anónima.
// 3.1 Dentro de un setTimeout
setTimeout(function () {
  console.log('Me atrasé un segundito');
}, 1000);

// 3.2 Dentro de un map()
const nombres = ['Juan', 'Ana', 'María', 'José'];

const nombresCompletos = nombres.map(function (nombre) {
  return `${nombre} Apellido`;
});
console.log(nombresCompletos);

// 4. Función flecha
function sumar(a, b) {
  return a + b;
}

const sumarFlecha = (a, b) => a + b; // return implícito (no es necesario escribir ´return´) cuando resultado va en una sola línea
const nombresCompletosFlecha = nombres.map((nombre) => `${nombre} Apellido`);
console.log(nombresCompletosFlecha);

// 5. Mostrar como se maneja this en función flehca (arrow functions no tienen contexto propio del this, heredan del contexto de la funcion en la que fue definida)

const usuario = {
  nombre: 'Ana',

  // 1. función declarada: this es el objeto que la llama ('usuario')
  saludar: function () {
    console.log('Funcion declarada:', this.nombre);
  },

  // 2. this lo hereda de afuera (window o global), fuera de las llaves {  } del objeto usuario
  saludarFlecha: () => {
    console.log('Flecha:', this.nombre);
  },

  // 3. Saludo con setTimeout
  saludarConRetraso: function () {
    // Error comun: function crea su propio 'this' (el de setTimeout)
    setTimeout(function () {
      console.log('Timeout regular', this.nombre);
    }, 1000);

    // Solucion moderna: Flecha no crea this, va a usar el de saludarConRetraso
    setTimeout(() => {
      console.log('Timeout con flecha', this.nombre);
    }, 1000);
  },
};

usuario.saludar(); // Regular: Ana
usuario.saludarFlecha(); // Flecha: undefined (hereda contexto del ambito global)
usuario.saludarConRetraso(); // Error en regular y ok en flecha

const personita = {
  nombre: 'Juan',
  edad: 25,
  saludar: function () {
    console.log('Personita saluda');
    console.log(`Hola, me llamo ${this.nombre}`);
  },
};

personita.saludar();
