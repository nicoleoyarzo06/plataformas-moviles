import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage {

  constructor() {}

  tiradaDiaria() {
    console.log('Tirada diaria seleccionada');
  }

  cartaAleatoria() {
    console.log('Carta aleatoria seleccionada');
  }

  consultarCarta() {
    console.log('Consultar carta seleccionada');
  }

}