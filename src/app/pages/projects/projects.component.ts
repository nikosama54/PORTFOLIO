import { Component } from '@angular/core';
import { ProjectCardComponent } from "../../components/project-card/project-card.component";
import { professionalProjects, personalProjects } from '../../data/project-data';
@Component({
  selector: 'app-projects',
  imports: [ProjectCardComponent,],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
professionalProjects = professionalProjects

personalProjects = personalProjects
}
