import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';

interface Avis {
  id: number;
  nom: string;
  date: string;
  commentaire: string;
  note: number;
  destination?: string;
}

@Component({
  selector: 'app-avis',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatChipsModule,
    MatSelectModule,
  ],
  templateUrl: './avis.html',
  styleUrls: ['./avis.scss']
})
export class AvisComponent {
  // Nouvel avis
  nouveauAvis: string = '';
  nomUtilisateur: string = '';
  noteSelectionnee: number = 5;
  destinationSelectionnee: string = '';
  
  // Liste des destinations
  destinations = [
    "Tunis", "Ariana", "Ben Arous", "Manouba", "Nabeul", "Zaghouan",
  "Bizerte", "Béja", "Jendouba", "Kef", "Siliana", "Kairouan",
  "Kasserine", "Sidi Bouzid", "Sousse", "Monastir", "Mahdia",
  "Sfax", "Gafsa", "Tozeur", "Kébili", "Gabès", "Médenine", "Tataouine",
  "La Marsa", "Carthage", "Sidi Bou Saïd", "Hammamet", "Sousse Médina",
  "Monastir Ribat", "Mahdia Médina", "Djerba", "Douz", "Tabarka"
  ];
  
  // Liste des avis existants
  avisListe: Avis[] = [
    {
      id: 5,
      nom: 'Nada Jawadi',
      date: '13 Decembre 2025',
      commentaire: 'Bonne randonnée mais un peu difficile pour les débutants. Les paysages de Toujane valent vraiment l\'effort. Guide sympa.',
      note: 3,
      destination: 'Toujane'
    },
    {
      id: 1,
      nom: 'Mohamed Trabelsi',
      date: '24 Octobre 2025',
      commentaire: 'Randonnée exceptionnelle à Korbous Les guides étaient très professionnels et attentifs. Paysages magnifiques, organisation parfaite. Je recommande vivement!',
      note: 4,
      destination: 'Korbous'
    },
    {
      id: 4,
      nom: 'Hamza Mouna',
      date: '03 Octobre 2025',
      commentaire: 'Moment magique à Tozeur. Le coucher de soleil a ONG Jmal est un souvenir gravé à jamais. Merci pour cette belle aventure.',
      note: 5,
      destination: 'Tozeur'
    },
    {
      id: 2,
      nom: 'Farah Mezoughi',
      date: '1 Octobre 2025',
      commentaire: 'Super expérience à Ain Drahem. Les paysages sont à couper le souffle. L\'accueil était chaleureux, la nourriture délicieuse. À refaire!',
      note: 5,
      destination: 'Ain Drahem'
    },
    
    {
      id: 3,
      nom: 'Amine Ben Salah',
      date: '5 Mai 2025',
      commentaire: 'Organisation parfaite de A à Z. Les plages sont magnifiques et surtout MAMAIA BEACH HAMMAMET c\'est Une expérience culturelle enrichissante.',
      note: 5,
      destination: 'Hammamet'
    },
    {
      id: 6,
      nom: 'Ines Marzouk',
      date: '12 Avril 2025',
      commentaire: 'Randonnée côtière très agréable à Bizerte. Parfait pour une première expérience. Organisation impeccable, groupe sympathique.',
      note: 2,
      destination: 'Bizerte'
    }
  ];

  // Statistiques
  get nombreAvis(): number {
    return this.avisListe.length;
  }

  get noteMoyenne(): number {
    if (this.avisListe.length === 0) return 0;
    const total = this.avisListe.reduce((sum, avis) => sum + avis.note, 0);
    return Math.round((total / this.avisListe.length) * 10) / 10;
  }

  // Ajouter un nouvel avis
  ajouterAvis() {
    if (!this.nomUtilisateur || !this.nouveauAvis || this.nouveauAvis.length < 10) {
    alert('Veuillez remplir votre nom et un commentaire d\'au moins 10 caractères');
      return;
    }

    const nouvelAvis: Avis = {
      id: this.avisListe.length + 1,
      nom: this.nomUtilisateur,
      date: new Date().toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      }),
      commentaire: this.nouveauAvis,
      note: this.noteSelectionnee,
      destination: this.destinationSelectionnee || 'Non spécifiée'
    };

    this.avisListe.unshift(nouvelAvis); // Ajoute au début
    alert(`Merci ${this.nomUtilisateur} pour votre avis!`);

    // Réinitialiser le formulaire
    this.nouveauAvis = '';
    this.nomUtilisateur = '';
    this.noteSelectionnee = 5;
    this.destinationSelectionnee = '';
    
    // Message de succès
    setTimeout(() => {
      alert('Merci pour votre avis! Il a été publié avec succès.');
    }, 100);
  }

  // Supprimer un avis (admin)
  supprimerAvis(avisId: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet avis?')) {
      this.avisListe = this.avisListe.filter(avis => avis.id !== avisId);
    }
  }

  // Obtenir les étoiles pour l'affichage
  getEtoiles(note: number): string[] {
    return Array(5).fill(0).map((_, i) => i < note ? 'star' : 'star_border');
  }

  // Obtenir la couleur selon la note
  getCouleurNote(note: number): string {
    if (note >= 4.5) return '#4CAF50'; // Vert
    if (note >= 3.5) return '#FFC107'; // Orange
    return '#F44336'; // Rouge
  }

  // Filtrer par destination
  filtrerParDestination(destination: string) {
    if (destination === 'Tous') {
      return this.avisListe;
    }
    return this.avisListe.filter(avis => avis.destination === destination);
  }

  // Obtenir les destinations uniques
  get destinationsUniques(): string[] {
    const destinations = this.avisListe.map(a => a.destination).filter(Boolean) as string[];
    return ['Tous', ...new Set(destinations)];
  }
  arrondirNote(note: number): number {
    return Math.round(note);
  }

  // Méthode pour formater le commentaire
  formatCommentaire(texte: string): string {
    if (!texte) return '';
    // Remplace les sauts de ligne
    return texte.replace(/\n/g, '<br>');
  }
}