import { Component, signal } from '@angular/core';
import { RouterLinkActive, RouterLinkWithHref, RouterOutlet } from '@angular/router';
import { Formulariio } from './components/formulariio/formulariio';
import { FORMERR } from 'dns';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLinkWithHref,RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = "Michelle";
  edad = 21;

  saludar(){
    this.title = "Usted tiene "+this.edad+"años";
    this.edad +=1;
  }
}
