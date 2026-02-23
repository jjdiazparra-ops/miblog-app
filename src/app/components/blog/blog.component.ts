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
      titulo: 'Un "ciclón bomba" paraliza el noreste de EEUU y obliga a cancelar miles de vuelos',
      imagen: 'https://static.hosteltur.com/app/public/uploads/img/articles/2026/02/23/L_164011_un-ciclon-bomba-paraliza-el-noreste-de-eeuu-y-obliga-a-cancelar-miles-de-vu.jpg',
      texto:  `La costa noreste de Estados Unidos se enfrenta esta semana a uno de los episodios invernales más severos de los últimos años. 
      La tormenta Ernesto, calificada por los expertos meteorológicos como un "ciclón bomba" por su rápida evolución, 
      ha cubierto de blanco estados clave como Nueva York, Nueva Jersey, Pensilvania y Massachusetts. 
      Con acumulaciones de nieve que superan los 45 centímetros en áreas urbanas y rachas de viento huracanadas, 
      la infraestructura de transporte ha quedado prácticamente inoperativa, afectando de manera relevante a la 
      conectividad aérea nacional e internacional, debido a miles de vuelos cancelados. Los aeropuertos de Nueva York y el de Boston, los más afectados.`,
      fecha: '23-02-2026'
    },
    {
      titulo: 'Abre el Parador de Ibiza, el primero de Baleares, tras 17 años y 47 M€ de inversión',
      imagen: 'https://static.hosteltur.com/app/public/uploads/img/articles/2026/02/23/L_144603_abre-el-parador-de-ibiza-el-primero-de-baleares-tras-17-anos-y-47-m-de-inve.jpg',
      texto: `En un acto institucional celebrado tras una primera visita a las instalaciones, Hereu ha destacado que este parador se 
      va a convertir en una “referencia pública de calidad y de respeto por la cultura, el patrimonio y la 
      sostenibilidad”. El Parador de Eivissa-Dalt Vila, que recibirá a sus primeros clientes a partir del próximo 10 de marzo, 
      ha supuesto una de las excavaciones arqueológicas más importantes de los últimos años en España y la rehabilitación de 
      patrimonio histórico de Dalt Vila, declarada como Patrimonio de la Humanidad por la UNESCO, y que ahora se podrá abrir en 
      parte al público, destacan desde la cadena pública.`,
      fecha: '23-02-2026'
    }
  ];

  // Capturamos los datos del formulario en esta variable
  nuevaNoticia: Noticia = { titulo: '', imagen: '', texto: '', fecha: '' };

  // Guardamos la noticia introducida en el formulario
  guardarNoticia() {
    // Obligamos a rellenar todos los campos del formulario antes de guardar la noticia
    if (this.nuevaNoticia.titulo === '' || this.nuevaNoticia.imagen === '' || 
        this.nuevaNoticia.texto === '' || this.nuevaNoticia.fecha === '') {
      alert('Todos los campos son obligatorios.');
      return;
    }

    // Se añade la nueva noticia 
    this.listaNoticias.push({ ...this.nuevaNoticia });

    // Inicializamos el formulario para la siguiente noticia
    this.nuevaNoticia = { titulo: '', imagen: '', texto: '', fecha: '' };
  }
}
