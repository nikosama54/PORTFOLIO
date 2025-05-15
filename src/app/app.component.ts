import { AfterViewInit, Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';
import { FlowbiteService } from '../app/services/flowbite.service';
import { initFlowbite } from 'flowbite';
import { HomeComponent } from "./pages/home/home.component";
import { ProjectsComponent } from "./pages/projects/projects.component";


@Component({
  selector: 'app-root',
  imports: [RouterModule, HomeComponent, ProjectsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, AfterViewInit {
  title = 'portfolio';
  ngAfterViewInit(): void {
   
  }
  constructor(private flowbiteService: FlowbiteService) { }
  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
  mostrarToast = false;
timeoutToast: any;

copiarCorreo(emailElement: HTMLElement) {
  const correo = emailElement.textContent?.trim();
  if (correo) {
    navigator.clipboard.writeText(correo).then(() => {
      this.mostrarToast = true;

      // Cierra el toast automáticamente después de 3 segundos
      clearTimeout(this.timeoutToast);
      this.timeoutToast = setTimeout(() => {
        this.mostrarToast = false;
      }, 3000);
    }).catch(err => {
      console.error('Error al copiar el correo:', err);
    });
  }
}

cerrarToast() {
  this.mostrarToast = false;
  clearTimeout(this.timeoutToast);
}

}
