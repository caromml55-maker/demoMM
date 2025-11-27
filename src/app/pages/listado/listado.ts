import { Component, OnInit } from '@angular/core';
import { GestionProductos } from '../../services/gestion-productos';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './listado.html',
  styleUrls: ['./listado.scss'],
})
export class Listado implements OnInit {
productos: any[]=[]

constructor(private gp:GestionProductos,
    private router:Router
){}


  ngOnInit(): void {
    this.productos = this.gp.getAll();
  }

  editar(index: number){
    console.log("Editando",this.productos[index],index);
    this.router.navigate(['/producto/editar',index]);
  }

  eliminar(index: number){
      console.log("Eliminando",this.productos[index]);
      this.gp.delete(index);
      console.log("despues de eliminar-lista actualizada: ",this.gp.getAll());
      this.actializar(index);
  }
  actializar(index:number){
    this.productos = [...this.gp.getAll()];
  }
}
