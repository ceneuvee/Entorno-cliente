import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Interprete } from './Interprete/Interprete.jsx'
import { Contenedor } from './Contenedor/Contenedor.jsx'
import { Pelicula } from './Pelicula/Pelicula.jsx'

function App() {

  return (
    /*
    <>
      <section>
        <Contenedor>

            <Interprete nombre="Arthur Morgan" imagen="https://i.blogs.es/51a35c/red-dead-redemption-2-1-/840_560.jpeg">
                arthurrrr
            </Interprete>
            <Interprete nombre="Arthur Morgan" imagen="https://i.blogs.es/51a35c/red-dead-redemption-2-1-/840_560.jpeg">
                arthurrrr
            </Interprete>
            <Interprete nombre="Arthur Morgan" imagen="https://i.blogs.es/51a35c/red-dead-redemption-2-1-/840_560.jpeg">
                arthurrrr
            </Interprete>

        </Contenedor>
      </section>
    </>
    */


    <>
    
      <section>

        <Contenedor>

          <Pelicula titulo="Spider-Man: Brand New Day" direccion="Amy Pascal, Rachel O'Connor, Kevin Feige, Avi Arad"
          imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj9sA54ULYdnw8YQRfoGwLKUx1SbUNoqxYq-dpIe-29w&s=10"
          >

            Tras el gran éxito global de Spider-Man: No Way Home, Spider-Man: Brand New Day marca una 
            etapa completamente nueva para Peter Parker y Spider-Man. Han pasado cuatro años desde 
            los acontecimientos de No Way Home, y Peter Parker ahora es un adulto que vive completamente
            solo, ha desaparecido voluntariamente de las vidas y recuerdos de quienes ama. Combatiendo
            el crimen en una Nueva York que ya no conoce su nombre, se ha dedicado por completo a 
            proteger su ciudad—un Spider-Man a tiempo completo—, pero a medida que aumentan las 
            exigencias sobre él, la presión desencadena una sorprendente evolución física que amenaza
            su existencia, al mismo tiempo que un extraño nuevo patrón de crímenes da lugar a 
            una de las amenazas más poderosas a las que se ha enfrentado.

            <Interprete nombre="Tom Holland" imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfmLj54gNUTF4pMGW_8bh5M9xq5RpsE1k-BjlYNajh0w&s=10"></Interprete>
            <Interprete nombre="Zendaya" imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7uRJxaaBKiKQU9_WPtiNwkTFaHvKncaJRYCcojMG1oQ&s=10"></Interprete>
            <Interprete nombre="Sadie Sink" imagen="https://hips.hearstapps.com/hmg-prod/images/43bb5157-c0a6-4249-9f7a-e8f091323573.jpeg?crop=0.666666666667xw:1xh;center,top&resize=640:*"></Interprete>

          </Pelicula>

        </Contenedor>

      </section>

    </>

  )
}

export default App
