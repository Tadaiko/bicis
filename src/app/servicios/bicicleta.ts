import { Injectable, inject  } from '@angular/core';
//Nuevo agregado
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BicicletaModel {
  _id?: string;
  marca: string;
  modelo: string;
  color: string;
  estacionamiento: string;
  fechaRegistro: Date;
  identificador: string;
}

@Injectable({
  providedIn: 'root'
})
export class Bicicleta {
  
  // Usar la API pública indicada en Postman
  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba/bicicleta';
  private apiEstablecimiento = 'https://backend-registroformulario.onrender.com/api-backend-prueba/establecimiento';
  private http = inject(HttpClient);

  getBicicletaPorEstudianteRut(rut:string): Observable<BicicletaModel[]> {
    return this.http.get<BicicletaModel[]>(`${this.apiUrl}/estudiante/${rut}`);
  }

  /** 🔹 Registrar una nueva bicicleta (por RUT de estudiante) */
  registrarBicicleta(data: {
    rut: string;
    marca: string;
    modelo?: string;
    color: string;
    estacionamiento: string;
    identificador?: string;
  }): Observable<any> {
    return this.http.post(`${this.apiUrl}/registrar`, data);
  }

  /** Listar todas las bicicletas */

  listarBicicletas(): Observable<BicicletaModel[]> {
    return this.http.get<BicicletaModel[]>(`${this.apiUrl}/listar`);
  }

  /**  Eliminar bicicleta por ID */

  eliminarBicicleta(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  /** Obtener establecimiento por identificador */
  obtenerEstablecimientoPorIdentificador(identificador: string): Observable<any> {
    return this.http.get(`${this.apiEstablecimiento}/listar`).pipe(
      // Filtrar por identificador (buscar en la respuesta)
    );
  }

}
