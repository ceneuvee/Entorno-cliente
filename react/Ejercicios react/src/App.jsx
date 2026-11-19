import Peliculas from "./u3.07/Peliculas.jsx";
import Listado from "./u3.08/ej1/Listado.jsx";
import ContadorLimite from "./u3.08/ej2/ContadorLimite.jsx";
import ContadorLikes from "./u3.08/ej3/ContadorLikes.jsx";
import Matriculados from "./u3.09/Matriculados.jsx";
import Inicio from "./u4/u4.07/componentes/Inicio.jsx";
import Contacto from "./u4/u4.07/componentes/Contacto.jsx";
import AcercaDe from "./u4/u4.07/componentes/AcercaDe.jsx";
import Productos from "./u4/u4.07/componentes/Productos.jsx";
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {

  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/contacto">Contacto</Link>
        <Link to="/acercaDe">AcercaDe</Link>
        <Link to="/productos">Productos</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Inicio/>}/>
        <Route path="/contacto" element={<Contacto/>}/>
        <Route path="/acercaDe" element={<AcercaDe/>}/>
        <Route path="/productos" element={<Productos/>}/>
      </Routes>
    </BrowserRouter>
  );

}

export default App;