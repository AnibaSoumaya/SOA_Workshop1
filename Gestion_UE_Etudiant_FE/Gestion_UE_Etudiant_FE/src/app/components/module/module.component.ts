import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ModuleService } from '../../services/module.service';
import { UEService } from '../../services/ue.service';
import { Module } from '../../models/module';
import { UniteEnseignement } from '../../models/unite-enseignement';
import { TypeModule } from '../../models/module';

@Component({
  selector: 'app-module',
  standalone: false,   
  templateUrl: './module.component.html',
  styleUrls: ['./module.component.css']
})
export class ModuleComponent implements OnInit {
  modules: Module[] = [];
  ues: UniteEnseignement[] = [];
  loading = false;
  error: string | null = null;
  success: string | null = null;
  editMode = false;

  formModule: any = { matricule: '', nom: '', coefficient: '', volumeHoraire: '', type: TypeModule.TRANSVERSAL, uniteEnseignement: null };

  moduleTypes = Object.values(TypeModule);

  constructor(private moduleService: ModuleService, private ueService: UEService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadModules();
    this.loadUEs();
  }

  loadModules(): void {
    this.loading = true;
    this.error = null;
    this.moduleService.getAll().subscribe(
      (data) => {
        this.modules = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      (error) => {
        this.error = 'Erreur lors du chargement des modules';
        this.loading = false;
        console.error(error);
      }
    );
  }

  getBadgeClass(type: TypeModule): string {
  const map: Record<TypeModule, string> = {
    [TypeModule.PROFESSIONNEL]: 'badge badge-prof',
    [TypeModule.TRANSVERSAL]:   'badge badge-trans',
    [TypeModule.RECHERCHE]:     'badge badge-rech',
  };
  return map[type] ?? 'badge';
}

  loadUEs(): void {
    this.ueService.getAll().subscribe(
      (data) => { this.ues = data; this.cdr.detectChanges(); },
      (err) => { console.error('Erreur chargement UEs', err); }
    );
  }

  deleteModule(matricule: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce module ?')) {
      this.moduleService.delete(matricule).subscribe(
        () => {
          this.modules = this.modules.filter(m => m.matricule !== matricule);
          this.success = 'Module supprimé avec succès.';
          this.cdr.detectChanges();
        },
        (error) => {
          this.error = 'Erreur lors de la suppression';
          console.error(error);
        }
      );
    }
  }

  submitForm(): void {
    this.error = null;
    this.success = null;

    const payload: Module = {
      matricule: String(this.formModule.matricule),
      nom: String(this.formModule.nom),
      coefficient: Number(this.formModule.coefficient),
      volumeHoraire: Number(this.formModule.volumeHoraire),
      type: this.formModule.type,
      uniteEnseignement: this.formModule.uniteEnseignement ? this.formModule.uniteEnseignement : undefined
    };

    if (this.editMode) {
      this.moduleService.update(payload.matricule, payload).subscribe(
        () => {
          this.modules = this.modules.map(m => m.matricule === payload.matricule ? { ...payload } : m);
          this.success = 'Module mis à jour.';
          this.cancelEdit();
          this.cdr.detectChanges();
        },
        (err) => { this.error = 'Erreur mise à jour'; console.error(err); }
      );
    } else {
      this.moduleService.add(payload).subscribe(
        () => {
          this.modules = [...this.modules, payload];
          this.success = 'Module ajouté.';
          this.resetForm();
          this.cdr.detectChanges();
        },
        (err) => { this.error = 'Erreur ajout'; console.error(err); }
      );
    }
  }

  editModule(m: Module): void {
    this.editMode = true;
    this.formModule = {
      matricule: m.matricule,
      nom: m.nom,
      coefficient: String(m.coefficient),
      volumeHoraire: String(m.volumeHoraire),
      type: m.type,
      uniteEnseignement: m.uniteEnseignement ? { ...m.uniteEnseignement } : null
    };
    this.error = null;
    this.success = null;
  }

  cancelEdit(): void {
    this.editMode = false;
    this.resetForm();
  }

  resetForm(): void {
    this.formModule = { matricule: '', nom: '', coefficient: '', volumeHoraire: '', type: TypeModule.TRANSVERSAL, uniteEnseignement: null };
  }

  trackByMatricule(index: number, item: Module) { return item.matricule; }
}
