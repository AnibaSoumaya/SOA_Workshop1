import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Module, UniteEnseignement } from '../../models';

@Component({
  selector: 'app-get-test',
  templateUrl: './get-test.component.html',
  styleUrls: ['./get-test.component.css'],
  standalone: false
})
export class GetTestComponent implements OnInit {
  uniteEnseignements: UniteEnseignement[] = [];
  modules: Module[] = [];
  loadingUE = false;
  loadingModules = false;
  error: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadUE();
    this.loadModules();
  }

  loadUE(): void {
    this.error = null;
    this.loadingUE = true;
    this.apiService.getAllUE().subscribe({
      next: data => {
        this.uniteEnseignements = data;
        this.loadingUE = false;
      },
      error: err => {
        this.error = 'Erreur GET UE : ' + err.message;
        this.loadingUE = false;
      }
    });
  }

  loadModules(): void {
    this.error = null;
    this.loadingModules = true;
    this.apiService.getAllModules().subscribe({
      next: data => {
        this.modules = data;
        this.loadingModules = false;
      },
      error: err => {
        this.error = 'Erreur GET modules : ' + err.message;
        this.loadingModules = false;
      }
    });
  }
}
