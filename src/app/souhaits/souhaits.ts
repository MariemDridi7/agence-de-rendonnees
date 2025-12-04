import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';


@Component({
  selector: 'app-souhaits',
  imports: [ CommonModule,
     FormsModule,
     MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatTooltipModule],

  templateUrl: './souhaits.html',
  styleUrl: './souhaits.scss',
})
export class Souhaits {
  souhaitSelectionne: string = '';
  autresVilles: string[] = [];
  nouvelleVille: string = '';
  
  // Liste complète des villes de Tunisie
  villesTunisie: string[] = [
    // Gouvernorats
    "Tunis", "Ariana", "Ben Arous", "Manouba", "Nabeul", "Zaghouan",
    "Bizerte", "Béja", "Jendouba", "Kef", "Siliana", "Kairouan",
    "Kasserine", "Sidi Bouzid", "Sousse", "Monastir", "Mahdia",
    "Sfax", "Gafsa", "Tozeur", "Kébili", "Gabès", "Médenine", "Tataouine",
    
    "La Marsa", "Carthage", "Sidi Bou Saïd", "Hammamet", "Sousse Médina",
    "Monastir Ribat", "Mahdia Médina", "Djerba", "Douz", "Tabarka",
    "Korbous", "Kelibia", "Bizerte Medina", "Tozeur Oasis",
    "Chenini", "Matmata", "Dougga", "Bullaregia", "El Jem",
    "Kerouane", "Ichkeul", "Cap Bon"
  ];
  
  souhaitsEnregistres: any[] = [];
  
  ajouterSouhait() {
    if (this.souhaitSelectionne || this.nouvelleVille.trim()) {
      const souhait = {
        id: Date.now(),
        date: new Date().toLocaleDateString('fr-FR'),
        destination: this.souhaitSelectionne || this.nouvelleVille,
        type: this.souhaitSelectionne ? 'liste' : 'personnalise'
      };
      
      this.souhaitsEnregistres.unshift(souhait);
      
      this.souhaitSelectionne = '';
      this.nouvelleVille = '';
    }
  }
  
  supprimerSouhait(id: number) {
    this.souhaitsEnregistres = this.souhaitsEnregistres.filter(s => s.id !== id);
  }
}