import { AfterViewInit, Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';
import { FlowbiteService } from '../../services/flowbite.service';
import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})

export class HomeComponent implements OnInit, AfterViewInit {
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