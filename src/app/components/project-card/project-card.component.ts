import { Component, Input } from '@angular/core';
import { TechIconsComponent } from "../tech-icons/tech-icons.component";
import { ProjectModalComponent } from "../project-modal/project-modal.component";

@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.component.html',
  styleUrls: ['./project-card.component.scss'],
  imports: [TechIconsComponent, ProjectModalComponent]
})
export class ProjectCardComponent {
  @Input() title = '';
  @Input() description = '';
  @Input() imageUrl = '';
  @Input() liveUrl = '';
  @Input() codeUrl?: string;
  @Input() private?: boolean = false;
  @Input() technologies: any = [];
  @Input() explain: {
    title: string;
    projectDescription: string;
    projectImage?: any;
  } = {
      title: '',
      projectDescription: '',
      projectImage: '',
    };
  goToUrl(url: string) {
    window.open(url, '_blank'); // nueva pestaña
    // o
    // window.location.href = url; // misma pestaña
  }
  showModal = false;

  openModal() {
    this.showModal = true;
    this.lockScroll()
  }

  closeModal() {
    this.showModal = false;
    this.unlockScroll();
  }
  
  lockScroll() {
    document.body.style.overflow = 'hidden';    
  }

  unlockScroll() {
    document.body.style.overflow = '';
  }
}
