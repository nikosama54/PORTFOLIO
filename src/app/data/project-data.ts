export interface ProjectExplain {
  title: string;
  projectDescription: string;
  projectImage: string;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  liveUrl: string;
  codeUrl?: string;
  imageUrl: string;
  private?: boolean;
  technologies: string[];
  explain: ProjectExplain;
}

export const professionalProjects: Project[] = [
  {
    title: 'Aplicativo OnTime',
    description:
      'Aplicativo web diseñado para administrar agentes, supervisores, clientes, jornadas laborales, infracciones y más. Está organizado por roles y es multi-país.',
    image: 'assets/images/portal-capacitacion.png',
    liveUrl: 'https://empresa.com/capacitacion',
    codeUrl: '',
    imageUrl: 'assets/images/clima.jpg',
    private: true,
    technologies: ['angular', 'typescript', 'material', 'nebular', 'bootstrap'],
    explain: {
      title: 'Aplicativo OnTime',
      projectDescription:
        'Es el aplicativo más complejo con el que he trabajado, desarrollado por un equipo de 8 personas: 3 desarrolladores frontend/backend, 4 desarrolladores SQL y 2 product managers. OnTime incluye 5 roles, 5 módulos principales y más de 30 submódulos. Tiene un tráfico de hasta 5.000 usuarios y cubre Colombia, Perú y Guyana. Desarrollado con Angular, Node.js y SQL.',
      projectImage: ''
    }
  },
  {
    title: 'Aplicativo TpForms',
    description:
      'Aplicativo web para crear, administrar y resolver formularios, emulando Google Forms para uso interno de la empresa.',
    image: 'assets/images/dashboard-interno.png',
    liveUrl: 'https://empresa.com/dashboard',
    codeUrl: '',
    imageUrl: 'assets/images/clima.jpg',
    private: true,
    technologies: ['angular', 'typescript', 'material', 'nebular', 'bootstrap'],
    explain: {
      title: 'Aplicativo TpForms',
      projectDescription:
        'Herramienta desarrollada para que empleados puedan generar y compartir formularios personalizados para encuestas internas o reportes.',
      projectImage: ''
    }
  },
  {
    title: 'Aplicativo TpAlert',
    description:
      'Aplicativo web y de escritorio diseñado para administrar agentes de call center, gestionar horarios, descansos y notificaciones.',
    image: 'assets/images/clientes.png',
    liveUrl: 'https://empresa.com/clientes',
    codeUrl: '',
    imageUrl: 'assets/images/clima.jpg',
    private: true,
    technologies: ['angular', 'vue', 'typescript', 'javascript', 'material'],
    explain: {
      title: 'Aplicativo TpAlert',
      projectDescription:
        'Plataforma que ayuda a supervisores y personal de RR.HH. a monitorear en tiempo real los descansos y estados de los agentes de call center.',
      projectImage: ''
    }
  }
];

export const personalProjects: Project[] = [
  {
    title: 'OnRoad',
    description:
      'Página web donde comparto mis experiencias viajando por Colombia en moto. Subo videos, fotos e información útil sobre cada destino.',
    image: 'assets/images/portafolio.png',
    liveUrl: 'https://miportafolio.com',
    codeUrl: 'https://github.com/nikosama54/portafolio',
    imageUrl: 'assets/images/clima.jpg',
    technologies: ['angular', 'typescript', 'material', 'nebular', 'bootstrap'],
    explain: {
      title: 'OnRoad',
      projectDescription:
        'Proyecto personal donde combino desarrollo web con mi pasión por los viajes. Documenté una travesía de más de 3.800 km por Colombia.',
      projectImage: ''
    }
  },
  {
    title: 'Medidor de Tilteo',
    description:
      'Aplicación web para saber si es prudente seguir jugando otra partida de "League of Legends", usando las APIs de Riot Games.',
    image: 'assets/images/netflix-clon.png',
    liveUrl: 'https://netflixclon.com',
    codeUrl: 'https://github.com/nikosama54/netflix-clon',
    imageUrl: 'assets/images/clima.jpg',
    technologies: ['angular', 'typescript', 'material'],
    explain: {
      title: 'Medidor de Tilteo',
      projectDescription:
        'Herramienta divertida que analiza tu desempeño reciente y te recomienda si deberías descansar o seguir jugando.',
      projectImage: ''
    }
  },
  {
    title: 'Acortador de Links',
    description:
      'Aplicación web desarrollada como parte de un curso, modificada con funcionalidades y estilos propios.',
    image: 'assets/images/todo.png',
    liveUrl: 'https://todoapp.com',
    codeUrl: 'https://github.com/nikosama54/todo-app',
    imageUrl: 'assets/images/clima.jpg',
    technologies: ['angular', 'typescript'],
    explain: {
      title: 'Acortador de Links',
      projectDescription:
        'Aplicación sencilla y útil para generar enlaces cortos, ideal para compartir en redes o mensajes.',
      projectImage: ''
    }
  }
];
