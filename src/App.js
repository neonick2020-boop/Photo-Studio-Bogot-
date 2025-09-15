import React, { useState } from "react";

export default function PhotoStudioSite() {
  const [modalPhoto, setModalPhoto] = useState(null);
  const [cart, setCart] = useState([]);
  const sampleImages = Array.from({ length: 8 }).map((_, i) => `https://picsum.photos/seed/photo${i}/800/800`);

  function openModal(idx) {
    setModalPhoto({ idx, url: sampleImages[idx] });
  }
  function closeModal() {
    setModalPhoto(null);
  }
  function buyPhoto(idx) {
    const item = { id: idx, url: sampleImages[idx], title: `Foto #${idx + 1}`, price: 10 };
    setCart((c) => [...c, item]);
    alert(`Añadido al carrito: ${item.title} - $${item.price} \n\nEn producción: aquí se redirigiría al pago.`);
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-md flex items-center justify-center font-bold">PF</div>
            <div>
              <h1 className="text-lg font-semibold">Casting Studio Online</h1>
              <p className="text-xs text-gray-500">Fotos para casting · Books digitales · Descargas</p>
            </div>
          </div>
          <nav className="space-x-4 text-sm">
            <a href="#services" className="hover:underline">Servicios</a>
            <a href="#gallery" className="hover:underline">Galería</a>
            <a href="#contact" className="hover:underline">Contacto</a>
            <a href="#" className="ml-3 inline-block px-3 py-1 bg-blue-600 text-white rounded">Reservar</a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-extrabold mb-4">Tu estudio de fotos para casting y actuación</h2>
            <p className="text-gray-600 mb-6">Sesiones rápidas, edición incluida y entrega digital. Ideal para actores y modelos que necesitan un book profesional.</p>
            <ul className="space-y-2 mb-6">
              <li>• Sesiones rápidas (20-30 min)</li>
              <li>• Galerías privadas con contraseña</li>
              <li>• Descargas y books digitales</li>
            </ul>
            <div className="flex gap-3">
              <a href="#services" className="px-4 py-2 bg-blue-600 text-white rounded">Ver precios</a>
              <a href="#contact" className="px-4 py-2 border rounded">Contáctanos</a>
            </div>
          </div>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img src="https://picsum.photos/seed/hero/1200/800" alt="Estudio" className="w-full h-72 object-cover" />
          </div>
        </section>

        <section id="services" className="mt-12 bg-white p-6 rounded-lg shadow">
          <h3 className="text-2xl font-bold mb-4">Servicios & Precios</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="border rounded p-4">
              <h4 className="font-semibold">Perfil Rápido</h4>
              <p className="text-sm text-gray-500">10 minutos · 3 fotos editadas</p>
              <div className="mt-3 font-bold">$15</div>
              <button className="mt-4 w-full px-3 py-2 bg-green-600 text-white rounded">Reservar</button>
            </div>
            <div className="border rounded p-4">
              <h4 className="font-semibold">Book Básico</h4>
              <p className="text-sm text-gray-500">30 minutos · 10 fotos editadas + PDF</p>
              <div className="mt-3 font-bold">$45</div>
              <button className="mt-4 w-full px-3 py-2 bg-green-600 text-white rounded">Reservar</button>
            </div>
            <div className="border rounded p-4">
              <h4 className="font-semibold">Book Premium</h4>
              <p className="text-sm text-gray-500">Sesión de 1 hora · 30 fotos editadas + Álbum digital</p>
              <div className="mt-3 font-bold">$90</div>
              <button className="mt-4 w-full px-3 py-2 bg-green-600 text-white rounded">Reservar</button>
            </div>
          </div>
        </section>

        <section id="gallery" className="mt-10">
          <h3 className="text-2xl font-bold mb-4">Galería (ejemplos)</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {sampleImages.map((src, i) => (
              <div key={i} className="rounded overflow-hidden shadow-sm bg-white">
                <button onClick={() => openModal(i)} className="block w-full">
                  <img src={`${src}`} alt={`Foto ${i + 1}`} className="w-full h-48 object-cover transform hover:scale-105 transition" />
                </button>
                <div className="p-3 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Foto #{i + 1}</div>
                    <div className="text-xs text-gray-500">Perfil · 800×800</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">$10</div>
                    <button onClick={() => buyPhoto(i)} className="mt-2 px-3 py-1 text-sm bg-blue-600 text-white rounded">Comprar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-12 bg-white p-6 rounded-lg shadow">
          <h3 className="text-2xl font-bold mb-4">Contacto & Reservas</h3>
          <p className="text-gray-600 mb-4">Envía tus datos y te responderemos para concretar fecha y galería privada.</p>
          <form className="grid md:grid-cols-2 gap-4">
            <input className="p-3 border rounded" placeholder="Tu nombre" />
            <input className="p-3 border rounded" placeholder="Correo electrónico" />
            <input className="p-3 border rounded" placeholder="Teléfono (opcional)" />
            <select className="p-3 border rounded">
              <option>Perfil Rápido - $15</option>
              <option>Book Básico - $45</option>
              <option>Book Premium - $90</option>
            </select>
            <textarea className="p-3 border rounded md:col-span-2" placeholder="Mensaje / detalles" />
            <button type="button" className="md:col-span-2 px-4 py-2 bg-blue-600 text-white rounded">Enviar mensaje</button>
          </form>
        </section>

        <section className="mt-8 p-4 bg-white rounded shadow flex items-center justify-between">
          <div>
            <div className="text-sm">Carrito: {cart.length} items</div>
            <div className="text-xs text-gray-500">(Simulación: en producción integre Stripe/PayPal)</div>
          </div>
          <div>
            <button onClick={() => { if (cart.length === 0) alert('Tu carrito está vacío'); else alert('En producción: redirigir al pago.'); }} className="px-4 py-2 bg-green-600 text-white rounded">Pagar</button>
          </div>
        </section>

      </main>

      <footer className="bg-white mt-12 py-6">
        <div className="max-w-5xl mx-auto px-6 text-sm text-gray-500 flex justify-between">
          <div>© {new Date().getFullYear()} Casting Studio Online</div>
          <div>Desarrollado por tu equipo · <a href="#" className="underline">Términos</a></div>
        </div>
      </footer>

      {modalPhoto && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={closeModal}>
          <div className="bg-white rounded-lg overflow-hidden max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={modalPhoto.url} alt="Preview" className="w-full h-96 object-cover" />
            <div className="p-4 flex items-center justify-between">
              <div>
                <div className="font-semibold">{`Foto #${modalPhoto.idx + 1}`}</div>
                <div className="text-sm text-gray-500">Precio: $10 · Formato digital</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => buyPhoto(modalPhoto.idx)} className="px-3 py-2 bg-blue-600 text-white rounded">Comprar</button>
                <button onClick={closeModal} className="px-3 py-2 border rounded">Cerrar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
