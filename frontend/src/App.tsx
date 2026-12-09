import { useEffect, useState } from 'react';

function App() {
  const [productos, setProductos] = useState<unknown[]>([]);
  const [error, setError] = useState('');

  async function obtenerProductos() {
    try {
      setError('');

      const respuesta = await fetch(
        'http://localhost:3000/productos'
      );

      if (!respuesta.ok) {
        throw new Error('Error al consultar productos');
      }

      const datos = await respuesta.json();
      setProductos(datos);

      console.log('Productos:', datos);
    } catch (error) {
      setError('No se pudo conectar con el backend');
      console.error(error);
    }
  }

  useEffect(() => {
    obtenerProductos();
  }, []);

  return (
    <div>
      <h1>Proyecto Full Stack - Semgrep</h1>

      <button onClick={obtenerProductos}>
        Consultar productos
      </button>

      {error && <p>{error}</p>}

      <pre>
        {JSON.stringify(productos, null, 2)}
      </pre>
    </div>
  );
}

export default App;