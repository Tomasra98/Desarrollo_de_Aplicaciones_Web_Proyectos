# Métodos del Ciclo de Vida de Angular

Este proyecto es una guía práctica que muestra cómo funcionan los diferentes métodos del ciclo de vida de un componente en Angular.

## Autor
Tomás Ramírez Agudelo

## Descripción
Este proyecto contiene ejemplos prácticos de cada uno de los métodos del ciclo de vida de Angular, mostrando cuándo se ejecuta cada uno y cómo se puede utilizar para gestionar diferentes aspectos de un componente.

## Métodos del Ciclo de Vida Implementados

### 1. ngOnInit y ngOnDestroy

- **ngOnInit()**: Se ejecuta una vez, después de que Angular haya inicializado todas las propiedades vinculadas por datos del componente. Es el lugar ideal para inicializar datos, realizar peticiones HTTP iniciales, y configurar suscripciones.
- **ngOnDestroy()**: Se ejecuta justo antes de que Angular destruya el componente. Es el lugar perfecto para realizar limpiezas, como cancelar suscripciones de Observables, detener temporizadores, y liberar recursos para evitar memory leaks.

### 2. ngDoCheck

- **ngDoCheck()**: Se ejecuta durante cada ciclo de detección de cambios de Angular. Permite realizar verificaciones personalizadas y responder a cambios que Angular no detectaría por sí solo. Debe usarse con cuidado ya que se ejecuta con mucha frecuencia.

### 3. ngOnChanges

- **ngOnChanges(changes: SimpleChanges)**: Se ejecuta cuando Angular detecta cambios en las propiedades de entrada (@Input) del componente. El parámetro `changes` proporciona los valores actuales y anteriores de las propiedades modificadas, así como si es la primera vez que se establece la propiedad.

### 4. ngAfterContentInit y ngAfterContentChecked

- **ngAfterContentInit()**: Se ejecuta una vez después de que Angular proyecta contenido externo (mediante `<ng-content>`) en la vista del componente.
- **ngAfterContentChecked()**: Se ejecuta después de cada verificación del contenido proyectado. Se ejecuta después de `ngDoCheck()` y se llama en cada ciclo de detección de cambios.

### 5. ngAfterViewInit y ngAfterViewChecked

- **ngAfterViewInit()**: Se ejecuta una vez después de que Angular inicializa las vistas del componente y las vistas de sus hijos. En este punto, todas las consultas a elementos del DOM (@ViewChild, @ViewChildren) ya están disponibles.
- **ngAfterViewChecked()**: Se ejecuta después de cada verificación de las vistas del componente y las vistas de sus hijos. Se llama en cada ciclo de detección de cambios después de `ngAfterContentChecked()`.

## Orden de Ejecución

Cuando todos los hooks están implementados, el orden de ejecución es el siguiente:

1. Constructor
2. ngOnChanges
3. ngOnInit
4. ngDoCheck
5. ngAfterContentInit
6. ngAfterContentChecked
7. ngAfterViewInit
8. ngAfterViewChecked
9. Paso 2-8 se repiten en cada ciclo de detección de cambios
10. ngOnDestroy

## Cómo ejecutar el proyecto

1. Clona el repositorio
2. Navega a la carpeta del proyecto: `cd Metodos-del-Ciclo-Vida-Angular`
3. Instala las dependencias: `npm install`
4. Ejecuta el servidor de desarrollo: `ng serve`
5. Abre tu navegador en: `http://localhost:4200`

## Tecnologías Utilizadas
- Angular 17
- TypeScript
- RxJS

## Estructura del Proyecto

- `app/lifecycle/on-init-destroy`: Ejemplo de ngOnInit y ngOnDestroy
- `app/lifecycle/do-check`: Ejemplo de ngDoCheck
- `app/lifecycle/on-changes`: Ejemplo de ngOnChanges
- `app/lifecycle/after-content`: Ejemplo de ngAfterContentInit y ngAfterContentChecked
- `app/lifecycle/after-view`: Ejemplo de ngAfterViewInit y ngAfterViewChecked
- `app/services/logger.ts`: Servicio utilizado para registrar los eventos del ciclo de vida
