import { Component, DoCheck as NgDoCheck, OnInit, KeyValueDiffers, KeyValueDiffer } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Logger } from '../../services/logger';

interface User {
  name: string;
  email: string;
}

@Component({
  selector: 'app-do-check',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './do-check.html',
  styleUrl: './do-check.css'
})
export class DoCheck implements NgDoCheck, OnInit {
  user: User = { name: 'Usuario', email: 'usuario@ejemplo.com' };
  oldUser: User = { ...this.user };
  changeDetected = false;
  changeLog: string[] = [];
  
  // Para detectar cambios de objetos
  userDiffer: KeyValueDiffer<string, any>;
  
  constructor(private differs: KeyValueDiffers, private logger: Logger) {
    this.logger.log('DoCheck: Constructor llamado');
    this.userDiffer = this.differs.find(this.user).create();
  }
  
  ngOnInit() {
    this.logger.log('DoCheck: ngOnInit llamado');
  }

  ngDoCheck() {
    this.logger.log('DoCheck: ngDoCheck llamado - Verificando cambios');
    
    // Detectar cambios usando KeyValueDiffer
    const changes = this.userDiffer.diff(this.user);
    
    if (changes) {
      this.changeDetected = true;
      
      changes.forEachChangedItem(item => {
        const message = `DoCheck detectó: Cambio en propiedad ${item.key} de '${item.previousValue}' a '${item.currentValue}'`;
        this.changeLog.push(message);
        this.logger.log(message);
      });
    } else {
      // No se detectaron cambios en el objeto user
      this.changeDetected = false;
    }
  }
  
  reset() {
    this.user = { name: 'Usuario', email: 'usuario@ejemplo.com' };
    this.changeLog = [];
    this.changeDetected = false;
    this.logger.log('DoCheck: Usuario reiniciado');
  }
}
