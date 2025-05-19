import { Component, Input, Output, EventEmitter } from '@angular/core';


@Component({
  selector: 'app-project-modal',
  imports: [],
  templateUrl: './project-modal.component.html',
  styleUrl: './project-modal.component.scss'
})
export class ProjectModalComponent {
  @Input() visible = false;
  @Input() projectTitle = '';
  @Input() projectDescription = '';
  @Input() projectImage = '';

  @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }
}
