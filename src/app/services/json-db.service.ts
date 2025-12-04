import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginData {
  id?: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  randonneeChoisie: string;
  dateRandonnee: string;
  lieuRandonnee: string;
  prixRandonnee: number;
  dateInscription?: string;
  status?: 'pending' | 'confirmed' | 'paid';
}

@Injectable({
  providedIn: 'root'
})
export class JsonDbService {
  private apiUrl = 'http://localhost:3000/logins';

  constructor(private http: HttpClient) {}

  // Enregistrer un login
  saveLogin(loginData: Omit<LoginData, 'id' | 'dateInscription' | 'status'>): Observable<any> {
    const data = {
      ...loginData,
      dateInscription: new Date().toISOString(),
      status: 'pending' as const
    };
    
    return this.http.post(this.apiUrl, data);
  }

  // Récupérer tous les logins
  getAllLogins(): Observable<LoginData[]> {
    return this.http.get<LoginData[]>(this.apiUrl);
  }

  // Récupérer un login par ID
  getLoginById(id: number): Observable<LoginData> {
    return this.http.get<LoginData>(`${this.apiUrl}/${id}`);
  }

  // Mettre à jour un login
  updateLogin(id: number, data: Partial<LoginData>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  // Supprimer un login
  deleteLogin(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}