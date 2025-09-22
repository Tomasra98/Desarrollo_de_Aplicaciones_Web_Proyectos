import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Logger {
  logs: string[] = [];
  
  log(message: string): void {
    this.logs.push(`${new Date().toLocaleTimeString()}: ${message}`);
    console.log(`[Logger]: ${message}`);
  }
  
  clear(): void {
    this.logs = [];
  }
  
  getLogs(): string[] {
    return this.logs;
  }
}
