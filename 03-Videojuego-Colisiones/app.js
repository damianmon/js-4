/** @type {HTMLCanvasElement} */

const canvas = document.getElementById("game");

const miVariable = canvas.getContext("2d");

class Control {
  constructor() {
    this.left = false;
    this.right = false;
    this.up = false;
    this.down = false;
    this.#addListeners();
  }

  #addListeners() {
    window.addEventListener("keydown", (event) => {
      if (
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)
      ) {
        event.preventDefault();
      }
      switch (event.key) {
        case "ArrowUp":
          this.up = true;
          break;
        case "ArrowDown":
          this.down = true;
          break;
        case "ArrowLeft":
          this.left = true;
          break;
        case "ArrowRight":
          this.right = true;
          break;
      }
    });

    window.addEventListener("keyup", (event) => {
      switch (event.key) {
        case "ArrowUp":
          this.up = false;
          break;
        case "ArrowDown":
          this.down = false;
          break;
        case "ArrowLeft":
          this.left = false;
          break;
        case "ArrowRight":
          this.right = fa;
          break;
      }
    });
  }
}

class Auto {
  constructor(x, y, ancho, alto) {
    this.x = x;
    this.y = y;
    this.ancho = ancho;
    this.alto = alto;
    this.mirandoAbajo = false;
    this.angulo = 0;
    this.color = color;
  }

  dibujar() {
    const { x, y, ancho, alto, color, angulo } = this;
    const inv = this.mirandoAbajo;
    const hw = ancho / 2;
    const hh = alto / 2;

    const capoY = inv ? hh - alto * 0.3 : -hh;
    const paraY = inv ? hh - alto * 0.38 : -hh + alto * 0.18;
    const lunetaY = inv ? -hh + alto * 0.18 : hh - alto * 0.28;

    ctx.save();
    ctx.translate(x + hw, y + hh);
    ctx.rotate(angulo);

    ctx.fillStyle = "#1a1a1a";
    const rW = ancho * 0.22;
    const rH = alto * 0.15;
    ctx.fillRect(-hw - rW * 0.4, -hh + alto * 0.06, rW, rH); // izq arriba
    ctx.fillRect(hw - rW * 0.6, -hh + alto * 0.06, rW, rH); // der arriba
    ctx.fillRect(-hw - rW * 0.4, -hh + alto * 0.79, rW, rH); // izq abajo
    ctx.fillRect(hw - rW * 0.6, -hh + alto * 0.79, rW, rH); // der abajo

    ctx.fillStyle = color;
    ctx.fillRect(-hw, -hh, ancho, alto);

    ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
    ctx.fillRect(-hw + ancho * 0.08, capoY, ancho * 0.84, alto * 0.28);

    ctx.fillStyle = "#b8dff5";
    ctx.fillRect(-hw + ancho * 0.14, paraY, ancho * 0.72, alto * 0.12);

    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    ctx.fillRect(
      -hw + ancho * 0.08,
      -hh + alto * 0.3,
      ancho * 0.84,
      alto * 0.4,
    );

    ctx.fillStyle = "#b8dff5";
    ctx.fillRect(-hw + ancho * 0.14, lunetaY, ancho * 0.72, alto * 0.08);

    ctx.restore();
  }

  colisiona(otroAuto) {
    return (
      this.x < otroAuto.x + otroAuto.ancho && // mi lado izq < su lado der
      this.x + this.ancho > otroAuto.x && // mi lado der  > su lado izq
      this.y < otroAuto.y + otroAuto.alto && // mi techo     < su piso
      this.y + this.alto > otroAuto.y // mi piso      > su techo
    );
  }
}

class AutoJugador extends Auto {
  constructor() {
    super(canvas.width / 2, canvas.height, 50, 80, "green");
    this.control = new Control();
    this.velocidad = 0;
    this.aceleracion = 0.2;
  }
  }
  
  mover(){
       this.#fisica();
  }

  #fisicas(){
   
        if (this.control.up) this.velocidad += this.aceleracion;
    
  }

