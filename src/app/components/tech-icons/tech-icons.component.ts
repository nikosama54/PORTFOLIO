import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tech-icons',
  imports: [],
  templateUrl: './tech-icons.component.html',
  styleUrl: './tech-icons.component.scss'
})
export class TechIconsComponent {
  @Input() technologies: string[] = [];
   
  
  iconMap: Record<string, string> = {
    angular: '/angular.png',
    vue:'/vue.png',
    typescript:'/typescript.png',
    javascript:"/javascript.png",
    bootstrap:'/bootstrap.png',
    nebular:"/nebular.png",    
    tailwind: '/tailwind.png',
    material:'/material.svg',
    csharp:'/csharp.png'

  };
  
}
