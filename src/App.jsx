import { useState, useRef } from 'react';

const PRODUCTOS_INICIALES = [
  {
    id: '0',
    anchorId: 'alimentos',
    categoria: 'alimentos',
    etiquetaCategoria: 'Alimentos · Perros',
    nombre: 'Premios para perro',
    descripcion: 'Un pequeño premio para celebrar lo que va aprendiendo.',
    precio: 16,
    imagen: 'imagenes/snacks-perro.png',
    alt: 'Bolsa de premios para perro',
  },
  {
    id: '11',
    categoria: 'alimentos',
    etiquetaCategoria: 'Alimentos · Perros y gatos',
    nombre: 'Tiras de pollo deshidratado',
    descripcion: 'Snack 100% natural, alto en proteína y libre de conservantes artificiales.',
    precio: 19,
    imagen: 'imagenes/tiras_pollo_deshidratado.png',
    alt: 'Bolsa de tiras de pollo deshidratado para mascotas',
  },
  {
    id: '12',
    categoria: 'alimentos',
    etiquetaCategoria: 'Alimentos · Perros y gatos',
    nombre: 'Hígado de res deshidratado',
    descripcion: 'Premio rico en hierro y nutrientes esenciales, ideal para entrenamiento.',
    precio: 17,
    imagen: 'imagenes/higado_res_deshidratado.png',
    alt: 'Bolsa de premios de hígado de res deshidratado',
  },
  {
    id: '13',
    categoria: 'alimentos',
    etiquetaCategoria: 'Alimentos · Gatos',
    nombre: 'Bocaditos de salmón para gato',
    descripcion: 'Snacks crujientes con alto contenido de omega 3 para un pelaje sedoso.',
    precio: 15,
    imagen: 'imagenes/bocaditos_salmon_gato.png',
    alt: 'Bolsa de bocaditos de salmón para gatos',
  },
  {
    id: '14',
    categoria: 'alimentos',
    etiquetaCategoria: 'Alimentos · Perros y gatos',
    nombre: 'Cubos de pollo liofilizado',
    descripcion: 'Conserva todo el sabor y nutrientes de la carne pura con textura crujiente.',
    precio: 21,
    imagen: 'imagenes/cubos_pollo_liofilizado.png',
    alt: 'Envase de cubos de pollo liofilizado',
  },
  {
    id: '15',
    categoria: 'alimentos',
    etiquetaCategoria: 'Alimentos · Perros y gatos',
    nombre: 'Tiras de pato deshidratado',
    descripcion: 'Proteína alternativa hipoalergénica de fácil digestión para mascotas sensibles.',
    precio: 23,
    imagen: 'imagenes/tiras_pato_deshidratado.png',
    alt: 'Bolsa de tiras de carne de pato deshidratada',
  },
  {
    id: '16',
    categoria: 'alimentos',
    etiquetaCategoria: 'Alimentos · Perros',
    nombre: 'Premios de piel de pescado',
    descripcion: 'Snack masticable que ayuda a la limpieza dental y aporta ácidos grasos naturales.',
    precio: 18,
    imagen: 'imagenes/premios_piel_pescado.png',
    alt: 'Bolsa de rollos crujientes de piel de pescado',
  },
  {
    id: '1',
    categoria: 'alimentos',
    etiquetaCategoria: 'Alimentos · Gatos',
    nombre: 'Bocaditos para gato',
    descripcion: 'Un pequeño premio para consentir a tu compañero.',
    precio: 14,
    imagen: 'imagenes/snacks-gato.png',
    alt: 'Bolsa de bocaditos para gato',
  },
  {
    id: '2',
    anchorId: 'accesorios',
    categoria: 'accesorios',
    etiquetaCategoria: 'Accesorios · Perros y gatos',
    nombre: 'Plato doble',
    descripcion: 'Dos espacios para colocar su comida y agua.',
    precio: 22,
    imagen: 'imagenes/plato-doble.png',
    alt: 'Plato doble azul para mascotas',
  },
  {
    id: '3',
    categoria: 'accesorios',
    etiquetaCategoria: 'Accesorios · Perros y gatos',
    nombre: 'Cama redonda',
    descripcion: 'Para echarse a gusto después de un paseo o una tarde de juego.',
    precio: 65,
    imagen: 'imagenes/cama.png',
    alt: 'Cama redonda color mostaza',
  },
  {
    id: '4',
    anchorId: 'juguetes',
    categoria: 'juguetes',
    etiquetaCategoria: 'Juguetes · Perros',
    nombre: 'Cuerda con nudos',
    descripcion: 'Para compartir un rato de juego con tu perro.',
    precio: 15,
    imagen: 'imagenes/cuerda.png',
    alt: 'Cuerda con nudos de colores',
  },
  {
    id: '5',
    categoria: 'juguetes',
    etiquetaCategoria: 'Juguetes · Gatos',
    nombre: 'Ratón de juguete',
    descripcion: 'Para esos ratos en los que tu gato quiere perseguir y jugar.',
    precio: 10,
    imagen: 'imagenes/raton.png',
    alt: 'Ratón de juguete gris',
  },
  {
    id: '6',
    anchorId: 'higiene',
    categoria: 'higiene',
    etiquetaCategoria: 'Higiene · Perros y gatos',
    nombre: 'Cepillo para mascotas',
    descripcion: 'Para acompañar su rutina de cepillado en casa.',
    precio: 20,
    imagen: 'imagenes/cepillo.png',
    alt: 'Cepillo de mango azul para mascotas',
  },
  {
    id: '8',
    categoria: 'higiene',
    etiquetaCategoria: 'Higiene · Perros',
    nombre: 'Shampoo de avena para perro',
    descripcion: 'Cuidado suave para su piel sensible y pelaje brillante.',
    precio: 24,
    imagen: 'imagenes/shampoo_avena_perros.png',
    alt: 'Botella de shampoo de avena para perro',
  },
  {
    id: '9',
    categoria: 'higiene',
    etiquetaCategoria: 'Higiene · Gatos',
    nombre: 'Shampoo suave para gato',
    descripcion: 'Fórmula delicada hipoalergénica para el cuidado del pelaje felino.',
    precio: 26,
    imagen: 'imagenes/shampoo_suave_gatos.png',
    alt: 'Botella de shampoo suave para gato',
  },
  {
    id: '10',
    categoria: 'higiene',
    etiquetaCategoria: 'Higiene · Perros y gatos',
    nombre: 'Bálsamo para patitas',
    descripcion: 'Hidrata y protege almohadillas y nariz de la resequedad y grietas.',
    precio: 18,
    imagen: 'imagenes/balsamo_patitas.png',
    alt: 'Envase de bálsamo hidratante para almohadillas de mascotas',
  },
  {
    id: '7',
    categoria: 'higiene',
    etiquetaCategoria: 'Higiene · Perros',
    nombre: 'Bolsas para paseo',
    descripcion: 'Para recoger los residuos durante sus paseos.',
    precio: 8,
    imagen: 'imagenes/bolsas.png',
    alt: 'Rollos de bolsas para paseo',
  },
];

const CATEGORIAS = [
  { id: 'todos', nombre: 'Todos' },
  { id: 'alimentos', nombre: 'Alimentos' },
  { id: 'accesorios', nombre: 'Accesorios' },
  { id: 'juguetes', nombre: 'Juguetes' },
  { id: 'higiene', nombre: 'Higiene' },
];

function mostrarPrecio(precio) {
  return 'S/ ' + precio.toFixed(2);
}

function App() {
  const [carrito, setCarrito] = useState([]);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [categoriaActiva, setCategoriaActiva] = useState('todos');
  const [mensajeCarrito, setMensajeCarrito] = useState(
    'Agrega los productos que te gusten y revisa tu carrito.'
  );
  const [paso, setPaso] = useState('carrito');

  const [nombreCliente, setNombreCliente] = useState('');
  const [telefonoCliente, setTelefonoCliente] = useState('');
  const [tipoEntrega, setTipoEntrega] = useState('recojo');
  const [metodoPago, setMetodoPago] = useState('yape');

  const [pedidoConfirmado, setPedidoConfirmado] = useState({
    comprobante: '',
    enlaceWhatsapp: '',
  });

  const dialogRef = useRef(null);
  const productosRef = useRef(null);

  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const estaVacio = carrito.length === 0;

  const productosFiltrados = PRODUCTOS_INICIALES.filter(
    (prod) => categoriaActiva === 'todos' || prod.categoria === categoriaActiva
  );

  function agregarProducto(producto) {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id);
      if (existe) {
        return prev.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          imagen: producto.imagen,
          cantidad: 1,
        },
      ];
    });
    setPaso('carrito');
    setMensajeCarrito(`Agregaste ${producto.nombre} al carrito.`);
  }

  function cambiarCantidad(id, accion) {
    const nuevoCarrito = carrito
      .map((item) => {
        if (item.id !== id) return item;
        if (accion === 'aumentar') return { ...item, cantidad: item.cantidad + 1 };
        if (accion === 'disminuir' && item.cantidad > 1) {
          return { ...item, cantidad: item.cantidad - 1 };
        }
        return null;
      })
      .filter(Boolean);

    const nuevoTotal = nuevoCarrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    setCarrito(nuevoCarrito);
    setPaso('carrito');
    setMensajeCarrito(`Carrito actualizado. Total: ${mostrarPrecio(nuevoTotal)}`);
  }

  function vaciarCarrito() {
    if (window.confirm('¿Seguro que quieres vaciar el carrito?')) {
      setCarrito([]);
      setPaso('carrito');
      setMensajeCarrito('El carrito está vacío.');
    }
  }

  function abrirModal() {
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }

  function cerrarModal() {
    if (dialogRef.current && dialogRef.current.open) {
      dialogRef.current.close();
    }
  }

  function iniciarCompra() {
    if (estaVacio) return;
    abrirModal();
    setPaso('datos');
  }

  function manejarRevisionPedido(e) {
    e.preventDefault();
    const nombre = nombreCliente.trim();
    const telefono = telefonoCliente.trim();

    if (nombre.length < 2) {
      alert('Escribe tu nombre.');
      return;
    }
    if (telefono.length !== 9 || isNaN(Number(telefono))) {
      alert('Escribe un número de teléfono de 9 dígitos.');
      return;
    }
    if (estaVacio) return;

    setPaso('revision');
  }

  function confirmarPedido() {
    if (estaVacio) return;

    let resumen = `Nombre: ${nombreCliente.trim()}\n`;
    resumen += `Teléfono: ${telefonoCliente.trim()}\n\n`;

    carrito.forEach((producto) => {
      resumen += `${producto.nombre} x ${producto.cantidad} - ${mostrarPrecio(
        producto.precio * producto.cantidad
      )}\n`;
    });

    resumen += `\nTotal: ${mostrarPrecio(total)}\n`;
    resumen += 'Pago: Yape\n';
    resumen += 'Recojo en tienda';

    const mensaje = 'Hola NaturPet, quiero enviar el comprobante de mi pedido.\n\n' + resumen;

    setPedidoConfirmado({
      comprobante: resumen,
      enlaceWhatsapp: `https://wa.me/51936745228?text=${encodeURIComponent(mensaje)}`,
    });

    setCarrito([]);
    setNombreCliente('');
    setTelefonoCliente('');
    setPaso('confirmacion');
    setMensajeCarrito('Pedido confirmado.');
  }

  function finalizarCompra() {
    cerrarModal();
    setPaso('carrito');
    productosRef.current?.scrollIntoView();
  }

  const textoPaso = {
    carrito: 'Paso 1 de 3 - Productos',
    datos: 'Paso 2 de 3 - Datos y pago',
    revision: 'Paso 3 de 3 - Revisa tu pedido',
    confirmacion: 'Pedido confirmado',
  }[paso];

  return (
    <>
      <header>
        <a href="#nosotros" className="logo-link">
          <img src="imagenes/logo.png" alt="Logo NaturPet" />
          <h1>NaturPet</h1>
        </a>
        <p>Alimentos y accesorios para tu mascota</p>
      </header>

      <nav>
        <button
          type="button"
          id="boton-menu"
          className="boton-menu"
          aria-expanded={menuAbierto}
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          {menuAbierto ? '✕ Cerrar' : '☰ Menú'}
        </button>
        <ul id="lista-menu" className={menuAbierto ? 'mostrar' : ''}>
          <li>
            <a href="#nosotros" onClick={() => setMenuAbierto(false)}>
              NOSOTROS
            </a>
          </li>
          <li>
            <a href="#productos" onClick={() => setMenuAbierto(false)}>
              PRODUCTOS
            </a>
          </li>
          <li>
            <a href="#carrito" onClick={() => setMenuAbierto(false)}>
              CARRITO (<span id="contador-carrito">{cantidadTotal}</span>)
            </a>
          </li>
          <li>
            <a href="#contacto" onClick={() => setMenuAbierto(false)}>
              CONTACTO
            </a>
          </li>
        </ul>
      </nav>

      <main>
        <section id="nosotros" className="bienvenida">
          <div className="bienvenida-texto">
            <h2>Nosotros</h2>
            <h3>Para sus paseos, juegos y siestas</h3>
            <p>
              Hay cosas pequeñas que alegran su día: un juguete nuevo, un premio o una cama cómoda.
              En NaturPet encontrarás artículos para acompañar a tu perro o gato en esos momentos.
            </p>
            <a className="enlace-productos" href="#productos">
              Ver nuestros productos
            </a>
          </div>
          <img
            className="bienvenida-imagen"
            src="imagenes/mascota-bienvenida.png"
            alt="Perro descansando en una cama junto a una ventana"
          />
        </section>

        <section id="productos" ref={productosRef}>
          <h2>Productos</h2>
          <p>Artículos para la alimentación, el descanso, el juego y el cuidado de tu mascota.</p>
          <p id="mensaje-carrito">{mensajeCarrito}</p>

          <h3>Categorías</h3>
          <ul className="categorias">
            {CATEGORIAS.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  className={`filtro-categoria ${categoriaActiva === cat.id ? 'activo' : ''}`}
                  onClick={() => setCategoriaActiva(cat.id)}
                >
                  {cat.nombre}
                </button>
              </li>
            ))}
          </ul>

          <div className="lista-productos">
            {productosFiltrados.map((producto) => (
              <div
                key={producto.id}
                className="producto"
                id={producto.anchorId}
                data-categoria={producto.categoria}
              >
                <img src={producto.imagen} alt={producto.alt} />
                <div className="producto-info">
                  <p className="categoria-producto">{producto.etiquetaCategoria}</p>
                  <h3>{producto.nombre}</h3>
                  <p>{producto.descripcion}</p>
                  <p className="precio">{mostrarPrecio(producto.precio)}</p>
                  <button
                    type="button"
                    className="agregar-carrito"
                    onClick={() => agregarProducto(producto)}
                  >
                    Agregar al carrito
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="nota-productos">
            Consulta las medidas, presentaciones y disponibilidad antes de pedir.
          </p>
        </section>

        <section id="carrito">
          <h2 id="titulo-carrito">Tu carrito</h2>
          {estaVacio && (
            <p id="carrito-vacio">Tu carrito está vacío. Elige algo del catálogo para empezar.</p>
          )}
          <ul id="lista-carrito">
            {carrito.map((producto) => {
              const subtotal = producto.precio * producto.cantidad;
              return (
                <li key={producto.id} className="item-carrito">
                  <div>
                    <strong>{producto.nombre}</strong>
                    <p>
                      {mostrarPrecio(producto.precio)} por unidad - Subtotal:{' '}
                      {mostrarPrecio(subtotal)}
                    </p>
                  </div>
                  <div className="controles-cantidad">
                    <button type="button" onClick={() => cambiarCantidad(producto.id, 'disminuir')}>
                      -
                    </button>
                    <span>Cantidad: {producto.cantidad}</span>
                    <button type="button" onClick={() => cambiarCantidad(producto.id, 'aumentar')}>
                      +
                    </button>
                    <button type="button" onClick={() => cambiarCantidad(producto.id, 'quitar')}>
                      Quitar
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="total-carrito">
            Total de productos: <strong id="total-carrito">{mostrarPrecio(total)}</strong>
          </p>
          <button type="button" id="vaciar-carrito" disabled={estaVacio} onClick={vaciarCarrito}>
            Vaciar carrito
          </button>
          <button
            type="button"
            id="continuar-compra"
            disabled={estaVacio}
            onClick={iniciarCompra}
          >
            Continuar compra
          </button>
          <p className="nota-productos">Los productos se recogen en tienda.</p>
        </section>

        <section className="sobre-tienda">
          <h2>Un poco sobre NaturPet</h2>
          <p>
            Queremos reunir en un solo lugar artículos para la comida, el juego y el cuidado de tu
            mascota.
          </p>
        </section>

        <section id="como-consultar">
          <h2>¿Cómo usar el carrito?</h2>
          <ol className="pasos">
            <li>Elige un producto y presiona «Agregar al carrito».</li>
            <li>Abre Carrito en el menú para revisar los productos y sus cantidades.</li>
            <li>
              Usa los botones + y − para cambiar cantidades, o «Quitar» para eliminar un producto.
            </li>
            <li>
              Presiona «Continuar compra» y completa tus datos y el método de pago en la ventana
              flotante. Revisa y confirma tu pedido.
            </li>
          </ol>
        </section>
      </main>

      <footer>
        <section id="contacto">
          <h2>Contacto</h2>
          <p>¿Buscas algo para tu mascota? Escríbenos y conversemos.</p>
          <div className="datos-atencion">
            <div>
              <h3>Horario de atención</h3>
              <p>09:00 a. m. a 09:00 p. m.</p>
            </div>
            <div>
              <h3>Recojo en tienda</h3>
              <a
                className="enlace-productos"
                href="https://maps.app.goo.gl/eybHAfJigcSNuFDu8?g_st=iw"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver ubicación en Google Maps
              </a>
            </div>
            <div>
              <h3>Formas de pago</h3>
              <p>Pregunta por las opciones disponibles.</p>
            </div>
          </div>
          <p>
            <a
              className="enlace-whatsapp"
              href="https://wa.me/51936745228?text=Hola%20NaturPet"
              target="_blank"
              rel="noopener noreferrer"
            >
              Escríbenos por WhatsApp
            </a>
          </p>
          <p className="pie-texto">NaturPet — Artículos para mascotas</p>
        </section>
      </footer>

      <button
        type="button"
        id="abrir-carrito-flotante"
        className="boton-carrito-flotante"
        onClick={abrirModal}
      >
        🛒 Carrito (<span id="cantidad-flotante">{cantidadTotal}</span>) ·{' '}
        <span id="importe-flotante">{mostrarPrecio(total)}</span>
      </button>

      <dialog ref={dialogRef} id="carrito-flotante" className="carrito-flotante">
        <div className="encabezado-carrito-flotante">
          <div>
            <h2 id="titulo-carrito-flotante">Tu carrito</h2>
            <p id="paso-compra-flotante">{textoPaso}</p>
          </div>
          <button
            type="button"
            id="cerrar-carrito-flotante"
            aria-label="Cerrar carrito"
            onClick={cerrarModal}
          >
            ✕
          </button>
        </div>

        <div className="contenido-carrito-flotante">
          {paso === 'carrito' && (
            <div id="productos-flotantes">
              {estaVacio && (
                <p id="vacio-flotante">Tu carrito está vacío. Agrega productos del catálogo.</p>
              )}
              <ul id="lista-carrito-flotante">
                {carrito.map((producto) => {
                  const subtotal = producto.precio * producto.cantidad;
                  return (
                    <li key={producto.id} className="producto-flotante">
                      <img src={producto.imagen} alt={producto.nombre} />
                      <div>
                        <strong>{producto.nombre}</strong>
                        <p>{mostrarPrecio(producto.precio)} por unidad</p>
                        <div className="controles-cantidad">
                          <button
                            type="button"
                            onClick={() => cambiarCantidad(producto.id, 'disminuir')}
                          >
                            -
                          </button>
                          <span>Cantidad: {producto.cantidad}</span>
                          <button
                            type="button"
                            onClick={() => cambiarCantidad(producto.id, 'aumentar')}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => cambiarCantidad(producto.id, 'quitar')}
                          >
                            Quitar
                          </button>
                        </div>
                        <p className="subtotal-flotante">Subtotal: {mostrarPrecio(subtotal)}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {paso !== 'carrito' && (
            <div id="compra" className="compra">
              {paso === 'datos' && (
                <form id="formulario-compra" onSubmit={manejarRevisionPedido}>
                  <h3>Datos para tu pedido</h3>
                  <p>Completa los campos obligatorios para continuar.</p>
                  <label htmlFor="nombre-cliente">Nombre</label>
                  <input
                    id="nombre-cliente"
                    type="text"
                    required
                    value={nombreCliente}
                    onChange={(e) => setNombreCliente(e.target.value)}
                  />

                  <label htmlFor="telefono-cliente">Teléfono</label>
                  <input
                    id="telefono-cliente"
                    type="tel"
                    required
                    value={telefonoCliente}
                    onChange={(e) => setTelefonoCliente(e.target.value)}
                  />

                  <label htmlFor="tipo-entrega">Tipo de entrega</label>
                  <select
                    id="tipo-entrega"
                    value={tipoEntrega}
                    onChange={(e) => setTipoEntrega(e.target.value)}
                  >
                    <option value="recojo">RECOJO EN TIENDA</option>
                  </select>

                  <label htmlFor="metodo-pago">Método de pago</label>
                  <select
                    id="metodo-pago"
                    required
                    value={metodoPago}
                    onChange={(e) => setMetodoPago(e.target.value)}
                  >
                    <option value="yape">Yape</option>
                  </select>

                  <div id="panel-pago-qr" className="panel-pago-qr">
                    <img
                      id="imagen-pago-qr"
                      src="imagenes/qr-yape.jpeg"
                      alt="QR de Yape de Angel Aron Rivas Chavez"
                    />
                  </div>

                  <p className="nota-productos">
                    <a
                      className="enlace-productos"
                      href="https://maps.app.goo.gl/eybHAfJigcSNuFDu8?g_st=iw"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver ubicación en Google Maps
                    </a>
                  </p>

                  <div className="acciones-compra">
                    <button type="submit">Revisar pedido</button>
                    <button type="button" id="cancelar-compra" onClick={() => setPaso('carrito')}>
                      Volver al carrito
                    </button>
                  </div>
                </form>
              )}

              {paso === 'revision' && (
                <div id="revision-pedido">
                  <h3 id="titulo-revision">Revisa tu pedido</h3>
                  <p id="resumen-cliente">
                    Nombre: {nombreCliente.trim()} - Teléfono: {telefonoCliente.trim()}
                  </p>
                  <p id="resumen-entrega">Entrega: Recojo en tienda</p>
                  <p id="resumen-pago">Método de pago: {metodoPago}</p>
                  <ul id="resumen-productos">
                    {carrito.map((producto) => (
                      <li key={producto.id}>
                        {producto.nombre} x {producto.cantidad} -{' '}
                        {mostrarPrecio(producto.precio * producto.cantidad)}
                      </li>
                    ))}
                  </ul>
                  <p className="total-carrito">
                    Total de productos: <strong id="resumen-total">{mostrarPrecio(total)}</strong>
                  </p>
                  <p id="resumen-envio">Recojo en tienda, sin costo de envío.</p>
                  <p>Revisa tus datos y productos antes de confirmar el pedido.</p>
                  <div className="acciones-compra">
                    <button type="button" id="confirmar-pedido" onClick={confirmarPedido}>
                      Confirmar pedido
                    </button>
                    <button type="button" id="editar-datos" onClick={() => setPaso('datos')}>
                      Editar datos
                    </button>
                  </div>
                </div>
              )}

              {paso === 'confirmacion' && (
                <div id="pedido-completado">
                  <h3 id="titulo-confirmacion">¡Pedido confirmado!</h3>
                  <p>
                    Envía el comprobante de pago por WhatsApp junto al resumen de tu pedido para
                    coordinar el recojo en tienda.
                  </p>
                  <p id="comprobante-pedido">{pedidoConfirmado.comprobante}</p>
                  <a
                    id="enviar-comprobante"
                    className="enlace-whatsapp"
                    href={pedidoConfirmado.enlaceWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Enviar comprobante de pago realizado
                  </a>
                  <p className="ayuda-comprobante">
                    Se abrirá WhatsApp con el resumen del pedido. Adjunta allí la imagen de tu
                    comprobante y envía el mensaje.
                  </p>
                  <button type="button" id="finalizar-compra" onClick={finalizarCompra}>
                    Seguir viendo productos
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {paso === 'carrito' && (
          <div id="pie-carrito-flotante" className="pie-carrito-flotante">
            <p className="total-carrito">
              Total: <strong id="total-flotante">{mostrarPrecio(total)}</strong>
            </p>
            <p>Recojo en tienda · Sin cargo de envío</p>
            <button
              type="button"
              id="comprar-desde-flotante"
              disabled={estaVacio}
              onClick={iniciarCompra}
            >
              Continuar compra
            </button>
            <button type="button" id="seguir-comprando" onClick={cerrarModal}>
              Seguir comprando
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}

export default App;