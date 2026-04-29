// ============================================================
// 02-logica_negocio.js — 20 Katas del Mundo Real
// Implementa cada clase para que los tests pasen.
// Ejecuta: npm test
// ============================================================

// ─────────────────────────────────────────────
// GESTIÓN DE USUARIOS (Katas 21-25)
// ─────────────────────────────────────────────

// Kata 21: Usuario
class Usuario {
  constructor(nombre, email) {
    this.nombre = nombre;
    this.email = email;
  }
}

// Kata 22: Admin
class Admin extends Usuario {
  constructor(nombre, email) {
    super(nombre, email);
  }

  banearUsuario(usuario) {
    usuario.baneado = true;
    return usuario;
  }
}

// Kata 23: Suscripcion
class Suscripcion {
  #plan;
  #vencimiento;

  constructor(plan, vencimiento) {
    this.#plan = plan;
    this.#vencimiento = new Date(vencimiento);
  }

  renovar(diasExtra) {
    this.#vencimiento.setDate(this.#vencimiento.getDate() + diasExtra);
    return this.#vencimiento;
  }

  get plan() {
    return this.#plan;
  }

  get vencimiento() {
    return this.#vencimiento;
  }
}

// Kata 24: Perfil
class Perfil {
  constructor(datos) {
    this.datos = datos;
  }

  actualizarDatos(nuevosDatos) {
    this.datos = { ...this.datos, ...nuevosDatos };
    return this.datos;
  }
}

// Kata 25: Auth
class Auth {
  #usuarios;

  constructor() {
    this.#usuarios = [];
  }

  registrar(nombre, email, password) {
    const nuevoUsuario = { nombre, email, password };
    this.#usuarios.push(nuevoUsuario);
    return nuevoUsuario;
  }

  login(email, password) {
    const usuario = this.#usuarios.find(
      (u) => u.email === email && u.password === password,
    );

    return usuario || null;
  }
}

// ─────────────────────────────────────────────
// EL VIDEOJUEGO RPG (Katas 26-30)
// ─────────────────────────────────────────────

// Kata 26 y 28: Personaje
class Personaje {
  constructor(nombre, hp, ataque) {
    this.nombre = nombre;
    this.hp = hp;
    this.ataque = ataque;
  }

  atacar(objetivo) {
    objetivo.hp -= this.ataque;

    if (objetivo.hp < 0) {
      objetivo.hp = 0;
    }
    return objetivo.hp;
  }
}

// Kata 27: Enemigo
class Enemigo {
  #loot;

  constructor(nombre, hp, ataque, loot) {
    this.nombre = nombre;
    this.hp = hp;
    this.ataque = ataque;
    this.#loot = loot;
  }

  atacar(objetivo) {
    objetivo.hp -= this.ataque;

    if (objetivo.hp < 0) {
      objetivo.hp = 0;
    }
    return objetivo.hp;
  }

  morir() {
    return this.#loot;
  }
}

// Kata 29: Inventario
class Inventario {
  constructor() {
    this.items = [];
  }

  agarrarItem(item) {
    this.items.push(item);
  }

  usarItem(nombre, personaje) {
    const index = this.items.findIndex((i) => i.nombre === nombre);
    if (index === -1) return null;
    const item = this.items[index];

    return personaje;
  }
}

// Kata 30: Pocion
class Pocion {
  constructor(nombre, cantidad) {
    this.nombre = nombre;
    this.cantidad = cantidad;
  }

  usar(personaje) {
    personaje.hp += this.cantidad;
    return personaje.hp;
  }
}

// ─────────────────────────────────────────────
// EL E-COMMERCE (Katas 31-35)
// ─────────────────────────────────────────────

// Kata 31 y 32: Producto
class Producto {
  constructor(id, nombre, precio, stock) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  vender(cantidad) {
    if (cantidad > this.stock) {
      throw new Error("Stock Insuficiente");
    }
    this.stock -= cantidad;

    return this.precio * cantidad;
  }
}

// Katas 33-35: Carrito
class Carrito {
  #productos;
  #descuento;

  constructor() {
    this.#productos = [];
    this.#descuento = 0;
  }

  agregar(producto, cantidad = 1) {
    if (cantidad <= 0) return;

    const existente = this.#productos.find(
      (p) => p.producto.id === producto.id,
    );

    if (existente) {
      existente.cantidad += cantidad;
    } else {
      this.#productos.push({ producto, cantidad });
    }
  }

  calcularTotal() {
    let total = this.#productos.reduce((acc, item) => {
      return acc + item.producto.precio * item.cantidad;
    }, 0);

    return total - total * this.#descuento;
  }

  aplicarCupon(codigo) {
    const cupones = {
      DESCUENTO: 0.1,
      DESCUENTO: 0.2,
    };

    if (cupones[codigo]) {
      this.#descuento = cupones[codigo];
    }
  }

  get productos() {
    return this.#productos;
  }
}

// ─────────────────────────────────────────────
// EL RESTAURANTE (Katas 36-40)
// ─────────────────────────────────────────────

// Kata 36: Mesa
class Mesa {
  constructor(numero, capacidad) {
    this.numero = numero;
    this.capacidad = capacidad;
  }
}

// Katas 37 y 38: Pedido
class Pedido {
  #platos;

  constructor(mesa) {
    this.mesa = mesa;
    this.#platos = [];
    this.cerrado = false;
  }

  agregarPlato(nombre, precio) {
    if (this.cerrado) {
      throw new Error("La mesa ya esta cerrada");
    }

    this.#platos.push({ nombre, precio });
  }

  cerrarMesa() {
    this.cerrado = true;

    const total = this.#platos.reduce((acc, plato) => {
      return acc + plato.precio;
    }, 0);

    return total;
  }

  get platos() {
    return this.#platos;
  }
}

// Katas 39 y 40: Restaurante
class Restaurante {
  constructor() {
    this.mesas = [];
    this.totalDia = 0;
  }

  agregarMesa(mesa) {
    this.mesas.push({
      ...mesa,
      ocupada: false,
    });
  }

  buscarMesaLibre(comensales) {
    const mesa = this.mesas.find(
      (m) => !m.ocupada && m.capacidad >= comensales,
    );

    if (mesa) {
      mesa.ocupada = true;
      return mesa;
    }
    return null;
  }

  cerrarCuenta(total) {
    this.totalDia += total;
  }

  recaudacionDelDia() {
    return this.totalDia;
  }
}

module.exports = {
  Usuario,
  Admin,
  Suscripcion,
  Perfil,
  Auth,
  Personaje,
  Enemigo,
  Inventario,
  Pocion,
  Producto,
  Carrito,
  Mesa,
  Pedido,
  Restaurante,
};
