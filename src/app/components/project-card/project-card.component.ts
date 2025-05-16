import { Component, Input } from '@angular/core';
import { TechIconsComponent } from "../tech-icons/tech-icons.component";

@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.component.html',
  styleUrls: ['./project-card.component.scss'],
  imports: [TechIconsComponent]
})
export class ProjectCardComponent {
  @Input() title = '';
  @Input() description = '';
  @Input() imageUrl = '';
  @Input() liveUrl = '';
  @Input() codeUrl?: string;
  @Input() private?:boolean = false;
  @Input() technologies:any=[]
  goToUrl(url: string) {
  window.open(url, '_blank'); // nueva pestaña
  // o
  // window.location.href = url; // misma pestaña
}
}
