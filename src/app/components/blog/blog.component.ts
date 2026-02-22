import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Importante para que el formulario funcione
import { CommonModule } from '@angular/common';

// Definimos cómo es una noticia
interface Noticia {
  titulo: string;
  imagen: string;
  texto: string;
  fecha: string;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [FormsModule, CommonModule], // Permitimos formularios y directivas básicas
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent {
  // 1. El Array con 2 noticias iniciales
  listaNoticias: Noticia[] = [
    {
      titulo: 'Primera Noticia',
      imagen: 'https://picsum.photos',
      texto: 'Contenido de la primera noticia de prueba.',
      fecha: '2024-03-20'
    },
    {
      titulo: 'Segunda Noticia',
      imagen: 'https://picsum.photos',
      texto: 'Otro contenido interesante para nuestro blog.',
      fecha: '2024-03-21'
    }
  ];

  // 2. Variable para capturar los datos del formulario (modelo temporal)
  nuevaNoticia: Noticia = { titulo: '', imagen: '', texto: '', fecha: '' };

  // 3. Función para guardar
  guardarNoticia() {
    // Validación: que no haya campos vacíos
    if (this.nuevaNoticia.titulo === '' || this.nuevaNoticia.imagen === '' || 
        this.nuevaNoticia.texto === '' || this.nuevaNoticia.fecha === '') {
      alert('¡Error! Todos los campos son obligatorios.');
      return;
    }

    // Si todo está bien, la añadimos al array
    this.listaNoticias.push({ ...this.nuevaNoticia });

    // Limpiamos el formulario para la siguiente noticia
    this.nuevaNoticia = { titulo: '', imagen: '', texto: '', fecha: '' };
  }
}
