import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {inject} from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GestionSimpsons {
  private urlBase ="https://thesimpsonsapi.com/api";

  constructor(private htpp: HttpClient) {  }

  getPersonajes(): Observable<any[]> {
          return this.htpp.get<any[]>(this.urlBase+"/characters");
        }
}
