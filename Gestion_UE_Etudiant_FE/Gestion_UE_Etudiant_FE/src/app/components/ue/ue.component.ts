import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { UEService } from '../../services/ue.service';
import { UniteEnseignement } from '../../models/unite-enseignement';

@Component({
  selector: 'app-ue',
  standalone: false,
  templateUrl: './ue.component.html',
  styleUrls: ['./ue.component.css']
})
export class UEComponent implements OnInit {
  ues: UniteEnseignement[] = [];
  loading = false;
  error: string | null = null;
  success: string | null = null;
  editMode = false;

  // Use a flexible form model (strings) so inputs can be text; we parse numbers before sending
  formUE: any = { code: '', domaine: '', responsable: '', credits: '', semestre: '' };

  constructor(private ueService: UEService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadUEs();
  }

  loadUEs(): void {
    this.loading = true;
    this.error = null;
    this.ueService.getAll().subscribe(
      (data) => { this.ues = data; this.loading = false; this.cdr.detectChanges(); },
      (error) => {
        this.error = 'Erreur lors du chargement des unités d\'enseignement';
        this.loading = false;
        console.error(error);
      }
    );
  }

  submitForm(): void {
    this.error = null;
    this.success = null;

    // Prepare payload with numeric conversions where appropriate
    const payload: UniteEnseignement = {
      code: Number(this.formUE.code),
      domaine: String(this.formUE.domaine),
      responsable: String(this.formUE.responsable),
      credits: Number(this.formUE.credits),
      semestre: Number(this.formUE.semestre)
    };

    if (this.editMode) {
      this.ueService.update(payload.code, payload).subscribe(
        () => {
            this.ues = this.ues.map(u => u.code === payload.code ? { ...payload } : u);
            this.success = 'UE mise à jour avec succès.';
            this.cancelEdit();
            this.cdr.detectChanges();
          },
          (error) => { this.error = 'Erreur lors de la mise à jour.'; console.error(error); }
      );
    } else {
      this.ueService.add(payload).subscribe(
        () => {
            this.ues = [...this.ues, { ...payload }];
            this.success = 'UE ajoutée avec succès.';
            this.resetForm();
            this.cdr.detectChanges();
          },
          (error) => { this.error = 'Erreur lors de l\'ajout.'; console.error(error); }
      );
    }
  }

  editUE(ue: UniteEnseignement): void {
    this.editMode = true;
    this.formUE = { ...ue };
    // convert numeric to string for text inputs
    this.formUE.code = String(this.formUE.code);
    this.formUE.credits = String(this.formUE.credits);
    this.formUE.semestre = String(this.formUE.semestre);
    this.error = null;
    this.success = null;
  }

  cancelEdit(): void {
    this.editMode = false;
    this.resetForm();
  }

  resetForm(): void {
    this.formUE = { code: '', domaine: '', responsable: '', credits: '', semestre: '' };
  }

  deleteUE(code: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette unité d\'enseignement ?')) {
      this.ueService.delete(code).subscribe(
        () => {
            this.ues = this.ues.filter(ue => ue.code !== code);
            this.success = 'UE supprimée avec succès.';
            this.cdr.detectChanges();
          },
          (error) => { this.error = 'Erreur lors de la suppression.'; console.error(error); }
      );
    }
  }

  trackByCode(index: number, item: UniteEnseignement) {
    return item.code;
  }
}