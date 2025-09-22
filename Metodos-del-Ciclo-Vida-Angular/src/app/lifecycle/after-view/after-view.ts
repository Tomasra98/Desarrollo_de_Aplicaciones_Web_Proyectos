import { Component, AfterViewInit, AfterViewChecked, ViewChild, ElementRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Logger } from '../../services/logger';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-after-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './after-view.html',
  styleUrl: './after-view.css'
})
export class AfterView implements OnInit, AfterViewInit, AfterViewChecked {
  private prevText = '';
  viewLogs: string[] = [];
  viewChecks = 0;
  text = 'texto inicial';
  
  // Capturar una referencia a un elemento del DOM
  @ViewChild('textInput') textInput!: ElementRef;
  
  constructor(private logger: Logger) {
    this.logger.log('AfterView: Constructor llamado');
  }
  
  ngOnInit() {
    this.logger.log('AfterView: ngOnInit llamado');
    // El ViewChild NO está disponible todavía aquí
    this.logIt('ngOnInit');
  }
  
  ngAfterViewInit() {
    // ViewChild ya está disponible aquí
    this.logger.log('AfterView: ngAfterViewInit llamado - Vista inicializada');
    this.logIt('ngAfterViewInit');
    this.prevText = this.text;
    
    // Ahora podemos acceder al elemento del DOM
    if (this.textInput) {
      this.logger.log(`AfterView: Elemento input encontrado, valor actual: "${this.textInput.nativeElement.value}"`);
    }
  }
  
  ngAfterViewChecked() {
    this.viewChecks++;
    this.logger.log('AfterView: ngAfterViewChecked llamado - Vista verificada');
    
    if (this.prevText !== this.text) {
      this.logger.log(`AfterView: Texto cambió de "${this.prevText}" a "${this.text}"`);
      this.prevText = this.text;
    }
    
    this.logIt(`ngAfterViewChecked (llamada #${this.viewChecks})`);
  }
  
  onTextChange() {
    this.logger.log(`AfterView: Texto cambiado por el usuario a "${this.text}"`);
  }
  
  focusInput() {
    if (this.textInput) {
      this.logger.log('AfterView: Enfocando input manualmente');
      this.textInput.nativeElement.focus();
    }
  }
  
  private logIt(hook: string) {
    const message = `${hook}`;
    this.viewLogs.push(message);
    this.logger.log(`AfterView: ${message}`);
  }
}
