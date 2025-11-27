import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { GestionProductos } from '../../services/gestion-productos';

@Component({
  selector: 'app-registro-producto',
  imports: [FormsModule,RouterModule,CommonModule],
  templateUrl: './registro-producto.html',
  styleUrls: ['./registro-producto.scss'],
})
export class RegistroProducto implements OnInit {
  
  estilo = 'yellow'
  
  producto = {
    codigo:'xrd',
    nombre: '',
    stock: 0
  }

  editIndex:number|null = null;
  constructor(private gp: GestionProductos,
    private route: ActivatedRoute,
    private router: Router
  ){}


  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id != null){
      this.editIndex = Number(id);
      const datos = this.gp.getAll()[this.editIndex];
      if (datos) {
        this.producto = {...datos}
      }
    }
  }
  guardar(){
    if(this.editIndex !== null){
      this.gp.update(this.editIndex, this.producto);
      console.log("Producto actualizado:", this.producto);
    }else{
      this.gp.add(this.producto)
      console.log("intento guardar",this.producto);
      
    }
    this.router.navigate(['/producto/listado'])
  }
}
