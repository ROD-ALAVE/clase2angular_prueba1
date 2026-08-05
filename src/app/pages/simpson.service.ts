// src/app/services/simpsons.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Character, SimpsonsResponse } from './pages.model';


@Injectable({
  providedIn: 'root'
})
export class SimpsonsService {
  private readonly API_URL = 'https://thesimpsonsapi.com/api/characters';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene todos los personajes con paginación
   * @param page Número de página (opcional)
   * @param limit Cantidad de resultados por página (opcional)
   */
  getCharacters(page?: number, limit?: number): Observable<SimpsonsResponse> {
    let params = new HttpParams();
    
    if (page) {
      params = params.set('page', page.toString());
    }
    
    if (limit) {
      params = params.set('limit', limit.toString());
    }

    return this.http.get<SimpsonsResponse>(this.API_URL, { params });
  }

  /**
   * Obtiene un personaje específico por su ID
   * @param id ID del personaje
   */
  getCharacterById(id: number): Observable<Character> {
    return this.http.get<Character>(`${this.API_URL}/${id}`);
  }

  /**
   * Obtiene personajes por nombre (búsqueda)
   * @param name Nombre del personaje a buscar
   */
  searchCharactersByName(name: string): Observable<SimpsonsResponse> {
    const params = new HttpParams().set('name', name);
    return this.http.get<SimpsonsResponse>(this.API_URL, { params });
  }

  /**
   * Obtiene personajes por género
   * @param gender Género del personaje (Male/Female)
   */
  getCharactersByGender(gender: string): Observable<SimpsonsResponse> {
    const params = new HttpParams().set('gender', gender);
    return this.http.get<SimpsonsResponse>(this.API_URL, { params });
  }

  /**
   * Obtiene personajes por estado
   * @param status Estado del personaje (Alive/Deceased)
   */
  getCharactersByStatus(status: string): Observable<SimpsonsResponse> {
    const params = new HttpParams().set('status', status);
    return this.http.get<SimpsonsResponse>(this.API_URL, { params });
  }

  /**
   * Obtiene una URL específica (para navegación de paginación)
   * @param url URL completa de la API
   */
  getCharactersByUrl(url: string): Observable<SimpsonsResponse> {
    return this.http.get<SimpsonsResponse>(url);
  }
}