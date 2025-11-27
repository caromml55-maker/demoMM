import { Routes } from '@angular/router';
import { RegistroProducto } from './pages/registro-producto/registro-producto';
import { App } from './app';
import { Formulariio } from './components/formulariio/formulariio';
import path from 'path';
import { Component } from '@angular/core';
import { Listado } from './pages/listado/listado';
import { PersonajesSimpson } from './pages/personajes-simpson/personajes-simpson';
import { Mover } from './pages/mover/mover';

export const routes: Routes = [
    {path:'',redirectTo: 'inicio',pathMatch: 'full'},
    {path:'inicio',component:Formulariio},
    {path:'producto/registrar',component:RegistroProducto},
    {path:'producto/editar/:id',component:RegistroProducto},
    {path:'producto/listado',component: Listado},
    {path:'simpsons/listado',component: PersonajesSimpson},
    {path:'mover',component: Mover}
];

