import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Importamos todos nuestros componentes de ciclo de vida
import { OnInitDestroy } from './lifecycle/on-init-destroy/on-init-destroy';
import { DoCheck } from './lifecycle/do-check/do-check';
import { OnChangesComponent } from './lifecycle/on-changes/on-changes';
import { AfterContent, ContentChildComponent } from './lifecycle/after-content/after-content';
import { AfterView } from './lifecycle/after-view/after-view';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    FormsModule,
    OnInitDestroy,
    DoCheck,
    OnChangesComponent,
    AfterContent,
    ContentChildComponent,
    AfterView
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Métodos del Ciclo de Vida de Angular');
  
  // Para el ejemplo de OnChanges
  personName = 'Juan';
  personAge = 30;
  
  activeTab = 'on-init-destroy'; // Tab inicial
  
  setActiveTab(tab: string) {
    this.activeTab = tab;
  }
  
  updatePerson() {
    // Actualizamos los inputs para demostrar OnChanges
    this.personName = `Usuario ${Math.floor(Math.random() * 100)}`;
    this.personAge = Math.floor(Math.random() * 50) + 20;
  }
}
