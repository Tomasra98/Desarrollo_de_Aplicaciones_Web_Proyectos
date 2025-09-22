import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Logger } from '../../services/logger';
import { Subscription, interval } from 'rxjs';

@Component({
  selector: 'app-on-init-destroy',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './on-init-destroy.html',
  styleUrl: './on-init-destroy.css'
})
export class OnInitDestroy implements OnInit, OnDestroy {
  timerSubscription?: Subscription;
  counter: number = 0;

  constructor(private logger: Logger) {
    this.logger.log('OnInitDestroy: Constructor llamado');
  }

  ngOnInit(): void {
    this.logger.log('OnInitDestroy: ngOnInit llamado - El componente ha sido inicializado');
    
    // Ejemplo de creación de un recurso que necesita ser limpiado en ngOnDestroy
    this.timerSubscription = interval(1000).subscribe(() => {
      this.counter++;
      this.logger.log(`OnInitDestroy: Timer tick ${this.counter}`);
    });
  }

  ngOnDestroy(): void {
    this.logger.log('OnInitDestroy: ngOnDestroy llamado - El componente será destruido');
    
    // Limpiamos recursos y subscripciones para evitar memory leaks
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
      this.logger.log('OnInitDestroy: Suscripción al timer cancelada');
    }
  }
}
