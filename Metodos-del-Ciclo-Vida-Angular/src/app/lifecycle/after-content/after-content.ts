import { Component, ContentChild, AfterContentInit, AfterContentChecked, ElementRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Logger } from '../../services/logger';

@Component({
  selector: 'app-content-child',
  standalone: true,
  template: `
    <div class="content-child">
      <p>Soy un componente hijo usado con ng-content</p>
      <p>Mi valor actual es: {{ value }}</p>
    </div>
  `,
  styles: [`
    .content-child {
      border: 1px solid blue;
      padding: 10px;
      margin: 10px 0;
      background-color: #e6f7ff;
    }
  `]
})
export class ContentChildComponent {
  value: string = 'valor inicial';
  
  updateValue(newValue: string) {
    this.value = newValue;
  }
}

@Component({
  selector: 'app-after-content',
  standalone: true,
  imports: [CommonModule, ContentChildComponent],
  templateUrl: './after-content.html',
  styleUrl: './after-content.css'
})
export class AfterContent implements OnInit, AfterContentInit, AfterContentChecked {
  private prevValue = '';
  contentChecks = 0;
  contentLogs: string[] = [];
  
  @ContentChild(ContentChildComponent) contentChild!: ContentChildComponent;
  
  constructor(private logger: Logger) {
    this.logger.log('AfterContent: Constructor llamado');
  }
  
  ngOnInit() {
    this.logger.log('AfterContent: ngOnInit llamado');
    this.logIt('ngOnInit');
  }
  
  ngAfterContentInit() {
    // contentChild está disponible aquí
    this.logger.log('AfterContent: ngAfterContentInit llamado - Contenido proyectado inicializado');
    this.logIt('ngAfterContentInit');
    this.prevValue = this.contentChild?.value || 'no hay valor';
    this.logger.log(`AfterContent: Valor inicial del contenido: ${this.prevValue}`);
  }
  
  ngAfterContentChecked() {
    this.contentChecks++;
    this.logger.log('AfterContent: ngAfterContentChecked llamado - Contenido verificado');
    
    if (this.contentChild) {
      const currentValue = this.contentChild.value;
      if (this.prevValue !== currentValue) {
        this.logger.log(`AfterContent: Valor del contenido cambió de "${this.prevValue}" a "${currentValue}"`);
        this.prevValue = currentValue;
      }
    }
    
    this.logIt(`ngAfterContentChecked (llamada #${this.contentChecks})`);
  }
  
  changeContentValue() {
    if (this.contentChild) {
      const newValue = `Nuevo valor ${new Date().toLocaleTimeString()}`;
      this.contentChild.updateValue(newValue);
      this.logger.log(`AfterContent: Solicitando cambio del valor del contenido a "${newValue}"`);
    }
  }
  
  private logIt(hook: string) {
    const message = `${hook}`;
    this.contentLogs.push(message);
    this.logger.log(`AfterContent: ${message}`);
  }
}
