import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';

// Campos de la noticia
interface Noticia {
  titulo: string;
  imagen: string;
  texto: string;
  fecha: string;
}

@Component({
  selector: 'app-blog',
  imports: [FormsModule, CommonModule], 
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})

export class BlogComponent {
  // Introducimos dos noticias de ejemplo para mostrar en el blog
  listaNoticias: Noticia[] = [
    {
      titulo: 'Artemisa II: el regreso a la Luna se retrasa a marzo por las fugas de hidrógeno',
      imagen: 'https://danielmarin.naukas.com/files/2026/02/AFRC2026-0017-17large.jpg',
      texto:  `Bueno, todos sabíamos que Artemisa II se iba a retrasar por culpa de las fugas de hidrógeno. Y, 
      efectivamente, así ha sido. El segundo cohete SLS Block 1 de la NASA realizó el 2 de febrero de 2026 la 
      esperada prueba de carga de propelentes, denominada WDR (Wet Dress Rehearsal) en la jerga aeroespacial. 
      Esta prueba consiste en llenar los tanques del SLS con hidrógeno y oxígeno líquidos, simulando todos los pasos de un 
      lanzamiento real hasta los últimos 20 segundos. Un total de 987 toneladas de propelentes en la etapa central 
      (144 toneladas de hidrógeno y 840 toneladas de oxígeno) y 12,7 toneladas en la segunda etapa ICPS.`,
      fecha: '04-02-2026'
    },
    {
      titulo: 'SpaceX y Blue Origin: la Luna es la prioridad absoluta',
      imagen: 'https://danielmarin.naukas.com/files/2026/02/Pad37_HLS_Low_Close_03_2338cf3a3b-580x326.png',
      texto: `Como sabemos, el administrador interino de la NASA Sean Duffy no logró permanecer en el cargo y su 
              'puesto ahora lo ocupa Jared Isaacman. Sin embargo, quién iba a decir que una de las pocas cosas que Duffy promovió 
              durante su breve paso por el cargo iba a pasar a ser una prioridad para la agencia espacial estadounidense. 
              Nos referimos, claro está, a poner por delante un alunizaje tripulado frente a otros proyectos espaciales, 
              con el objetivo de vencer a China en esta nueva carrera lunar. Aunque más que vencer a nadie, en realidad de lo que estamos 
              hablando es de evitar más retrasos, pues no olvidemos que cuando el programa Artemisa nació en 2019 el primer alunizaje estaba 
              previsto para 2024, mientras que desde que China confirmó en 2023 que planea llevar a cabo su primera misión a la superficie lunar 
              antes del fin de 2030 no se han anunciado más retrasos (lo que no significa que no termine habiéndolos).`,
      fecha: '08-02-2026'
    }
  ];

  // Capturamos los datos del formulario en esta variable
  nuevaNoticia: Noticia = { titulo: '', imagen: '', texto: '', fecha: '' };

  // Guardamos la noticia introducida en el formulario
  guardarNoticia() {
    // Validación: que no haya campos vacíos
    if (this.nuevaNoticia.titulo === '' || this.nuevaNoticia.imagen === '' || 
        this.nuevaNoticia.texto === '' || this.nuevaNoticia.fecha === '') {
      alert('Todos los campos son obligatorios.');
      return;
    }

    // Se añade la nueva noticia al principio de la lista para que aparezca primero
    this.listaNoticias.push({ ...this.nuevaNoticia });

    // Inicializamos el formulario para la siguiente noticia
    this.nuevaNoticia = { titulo: '', imagen: '', texto: '', fecha: '' };
  }
}
