import { Injectable, ɵgetUnknownPropertyStrictMode } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GestionProductos {
  
  productos: any[] = []

  add(producto: any){
    this.productos.push(producto)
    console.log("productos: ",producto)
  }

  getAll(){
    return this.productos;
  }
  update(index:number, producto:any){
    this.productos[index] = producto;
    console.log("Producto actualizado:", producto);
  }
  delete(index:number){
    this.productos.splice(index, 1);
    console.log("Producto eliminado en el índice:", index);
  }

}
