import { Component, Input, OnChanges as NgOnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Logger } from '../../services/logger';

@Component({
  selector: 'app-on-changes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './on-changes.html',
  styleUrl: './on-changes.css'
})
export class OnChangesComponent implements NgOnChanges {
  @Input() name: string = '';
  @Input() age: number = 0;
  
  changeLog: string[] = [];
  
  constructor(private logger: Logger) {
    this.logger.log('OnChanges: Constructor llamado');
  }

  ngOnChanges(changes: SimpleChanges) {
    this.logger.log('OnChanges: ngOnChanges llamado - Detectando cambios en @Input()');
    
    for (const propName in changes) {
      const change = changes[propName];
      const current = JSON.stringify(change.currentValue);
      const previous = JSON.stringify(change.previousValue);
      const message = `${propName}: cambió de ${previous} a ${current}`;
      
      this.changeLog.push(message);
      this.logger.log(`OnChanges: ${message}`);
      
      if (change.isFirstChange()) {
        const firstChangeMsg = `${propName}: primera inicialización`;
        this.changeLog.push(firstChangeMsg);
        this.logger.log(`OnChanges: ${firstChangeMsg}`);
      }
    }
  }
  
  resetLog() {
    this.changeLog = [];
    this.logger.log('OnChanges: Log reiniciado');
  }
}
