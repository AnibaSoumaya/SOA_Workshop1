import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UniteEnseignement, Module } from '../models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8083/Gestion_UE_VF_war_exploded/api';

  constructor(private http: HttpClient) {}

  // ===== UE Endpoints =====
  getAllUE(): Observable<UniteEnseignement[]> {
    return this.http.get<UniteEnseignement[]>(`${this.apiUrl}/ue/all`);
  }

  createUE(ue: UniteEnseignement): Observable<UniteEnseignement> {
    return this.http.post<UniteEnseignement>(`${this.apiUrl}/ue`, ue);
  }

  updateUE(code: number, ue: UniteEnseignement): Observable<UniteEnseignement> {
    return this.http.put<UniteEnseignement>(`${this.apiUrl}/ue/${code}`, ue);
  }

  deleteUE(code: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/ue/${code}`);
  }

  // ===== Module Endpoints =====
  getAllModules(): Observable<Module[]> {
    return this.http.get<Module[]>(`${this.apiUrl}/mdl/list`);
  }

  getModuleByMatricule(matricule: string): Observable<Module> {
    return this.http.get<Module>(`${this.apiUrl}/mdl/list/${matricule}`);
  }

  createModule(module: Module): Observable<any> {
    return this.http.post(`${this.apiUrl}/mdl/add`, module);
  }

  updateModule(matricule: string, module: Module): Observable<any> {
    return this.http.put(`${this.apiUrl}/mdl/update/${matricule}`, module);
  }

  deleteModule(matricule: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/mdl/list/${matricule}`);
  }
}
