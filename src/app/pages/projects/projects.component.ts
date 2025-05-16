import { Component } from '@angular/core';
import { ProjectCardComponent } from "../../components/project-card/project-card.component";

@Component({
  selector: 'app-projects',
  imports: [ProjectCardComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
professionalProjects = [
  {
    title: 'Aplicativo OnTime',
    description:
      'Aplicativo Web pensada para adminsitrar agentes, supervisores, clientes, jornadas laborales, infracciones y más, catalogado por roles y multi país.',
    image: 'assets/images/portal-capacitacion.png',
    liveUrl: 'https://empresa.com/capacitacion',
    codeUrl: '',
    imageUrl: 'assets/images/clima.jpg',
    private:true,
    technologies:['angular', 'typescript', 'material', 'nebular', 'bootstrap']
  },
  {
    title: 'Aplicativo TpForms',
    description:
      'Aplicativo Web para creación, administración y resolución de formularios emulando un Google Forms para uso interno de la empresa.',
    image: 'assets/images/dashboard-interno.png',
    liveUrl: 'https://empresa.com/dashboard',
    codeUrl: '',
    imageUrl: 'assets/images/clima.jpg',
    private:true,
    technologies:['angular', 'typescript', 'material', 'nebular','bootstrap']
  },
  {
    title: 'Aplicativo TpAlert',
    description:
      'Aplicativo Web y Desktop pensado para administrar agentes de CallCenter, horarios, tiempos de descanso y notificaciones.',
    image: 'assets/images/clientes.png',
    liveUrl: 'https://empresa.com/clientes',
    codeUrl: '',
    imageUrl: 'assets/images/clima.jpg',
    private:true,
    technologies:['angular', 'vue','typescript','javascript','material']
  }
];

personalProjects = [
  {
    title: 'OnRoad',
    description:
      'Página web donde cuento mis experiencias viajando por Colombia en moto, subo los videos y fotos del viaje además de información relevante sobre la aventura.',
    image: 'assets/images/portafolio.png',
    liveUrl: 'https://miportafolio.com',
    codeUrl: 'https://github.com/nikosama54/portafolio',
    imageUrl: 'assets/images/clima.jpg'
  },
  {
    title: 'Medidor de tilteo',
    description:
      'Aplicación web que desarrollé para medir si era prudente seguir jugando una partida más en "League of Legends" tomando APIs directamente de RIOTGAMES.',
    image: 'assets/images/netflix-clon.png',
    liveUrl: 'https://netflixclon.com',
    codeUrl: 'https://github.com/nikosama54/netflix-clon',
    imageUrl: 'assets/images/clima.jpg'
  },
  {
    title: 'Acortador de Links',
    description:
      'Aplicación web que desarrollé como ejercicio de un curso y modifiqué a gusto propio.',
    image: 'assets/images/todo.png',
    liveUrl: 'https://todoapp.com',
    codeUrl: 'https://github.com/nikosama54/todo-app',
    imageUrl: 'assets/images/clima.jpg'
  }
];
}
