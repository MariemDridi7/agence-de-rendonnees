import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

// Import du service de base de données
import { JsonDbService } from '../services/json-db.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatDividerModule,
    MatSnackBarModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  // Informations personnelles
  nom: string = '';
  prenom: string = '';
  telephone: string = '+216';
  email: string = '';
  
  // Informations randonnée
  randonneeChoisie: string = '';
  dateRandonnee: Date = new Date();
  lieuRandonnee: string = '';
  prixRandonnee: number = 0;
  placesDisponibles: number = 0;
  
  // Conditions
  accepteConditions: boolean = false;
  
  // État du formulaire
  messageConfirmation: string = '';
  isSubmitting: boolean = false;
  
  // Pour afficher les détails de la réservation
  reservationActive: boolean = false;
  reservationData: any = null;
  
  // Date minimum pour le datepicker
  minDate: Date = new Date();

  constructor(
    private route: ActivatedRoute,
    private jsonDbService: JsonDbService,
    private snackBar: MatSnackBar
  ) {
    // Date par défaut : demain
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.dateRandonnee = tomorrow;
    this.minDate = new Date(); // Aujourd'hui comme date minimum
  }

  ngOnInit() {
    // Récupérer les paramètres d'URL quand la page se charge
    this.route.queryParams.subscribe(params => {
      if (params['randonnee']) {
        // Une réservation est en cours
        this.reservationActive = true;
        this.reservationData = params;
        
        // Récupérer les données de la randonnée
        this.randonneeChoisie = params['randonnee'] || '';
        this.lieuRandonnee = params['lieu'] || '';
        this.prixRandonnee = +params['prix'] || 0;
        this.placesDisponibles = +params['places'] || 0;
        
        // Convertir la date si fournie
        if (params['date']) {
          const dateParam = new Date(params['date']);
          // Vérifier que la date n'est pas dans le passé
          if (dateParam >= this.minDate) {
            this.dateRandonnee = dateParam;
          }
        }
      }
    });
  }

  // Calculer la date limite de paiement (1 semaine avant)
  getDateLimitePaiement(): string {
    if (!this.dateRandonnee) return '';
    
    const dateLimite = new Date(this.dateRandonnee);
    dateLimite.setDate(dateLimite.getDate() - 7);
    
    return dateLimite.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  // Formater le prix avec devise
  getPrixFormate(): string {
    return `${this.prixRandonnee} DT`;
  }

  // Formater la date
  getDateFormatee(): string {
    return this.dateRandonnee.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  validerInscription() {
    // Validation des conditions
    if (!this.accepteConditions) {
      this.snackBar.open('Veuillez accepter les conditions de paiement', 'OK', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    // Validation des champs requis
    if (!this.nom || !this.prenom || !this.telephone || !this.email) {
      this.snackBar.open('Veuillez remplir tous les champs obligatoires', 'OK', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    // Validation du format téléphone
    const phoneRegex = /^\+216[0-9]{8}$/;
    if (!phoneRegex.test(this.telephone)) {
      this.snackBar.open('Format téléphone invalide. Utilisez: +216XXXXXXXX', 'OK', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.snackBar.open('Format email invalide', 'OK', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    // Vérifier si la date est valide
    if (!this.isDateValide()) {
      this.snackBar.open('La date de randonnée ne peut pas être dans le passé', 'OK', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    this.isSubmitting = true;

    // Préparer les données pour la base de données
    const loginData = {
      nom: this.nom,
      prenom: this.prenom,
      email: this.email,
      telephone: this.telephone,
      randonneeChoisie: this.randonneeChoisie || 'Non spécifiée',
      dateRandonnee: this.dateRandonnee.toISOString(),
      lieuRandonnee: this.lieuRandonnee || 'Non spécifié',
      prixRandonnee: this.prixRandonnee || 0
    };

    // Enregistrer dans la base de données
    this.jsonDbService.saveLogin(loginData).subscribe({
      next: (response: any) => {
        // Message de confirmation
        let messageBase = `✅ RÉSERVATION CONFIRMÉE ET ENREGISTRÉE !\n\n`;
        messageBase += `📋 **Référence :** #${response.id}\n`;
        messageBase += `👤 **Client :** ${this.prenom} ${this.nom}\n\n`;
        
        if (this.reservationActive) {
          messageBase += `🎯 **Randonnée :** ${this.randonneeChoisie}\n`;
          messageBase += `📍 **Lieu :** ${this.lieuRandonnee}\n`;
          messageBase += `📅 **Date :** ${this.getDateFormatee()}\n`;
          messageBase += `💰 **Prix :** ${this.getPrixFormate()}\n`;
          messageBase += `⏰ **Jours restants :** ${this.getJoursRestants()} jours\n\n`;
        }
        
        messageBase += `📧 **Email :** ${this.email}\n`;
        messageBase += `📞 **Téléphone :** ${this.telephone}\n`;
        messageBase += `⏳ **Date limite paiement :** ${this.getDateLimitePaiement()}\n\n`;
        messageBase += `*Un guide vous contactera dans les 24h pour les détails.*`;
        
        this.messageConfirmation = messageBase;
        this.isSubmitting = false;

        // Notification de succès
        this.snackBar.open('✅ Réservation enregistrée avec succès !', 'OK', {
          duration: 5000,
          panelClass: ['success-snackbar']
        });

        // Réinitialiser le formulaire après 5 secondes
        setTimeout(() => {
          this.resetForm();
        }, 5000);
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.isSubmitting = false;
        
        // Message d'erreur
        this.messageConfirmation = `⚠️ **ATTENTION :** La réservation n'a pas pu être enregistrée dans la base de données.\n\n`;
        this.messageConfirmation += `Veuillez contacter l'agence au +216 XX XXX XXX pour confirmer votre inscription.\n\n`;
        this.messageConfirmation += `**Détails de votre réservation :**\n`;
        this.messageConfirmation += `• ${this.prenom} ${this.nom}\n`;
        this.messageConfirmation += `• ${this.randonneeChoisie}\n`;
        this.messageConfirmation += `• ${this.getDateFormatee()}`;
        
        this.snackBar.open('❌ Erreur de connexion à la base de données', 'OK', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  resetForm() {
    this.nom = '';
    this.prenom = '';
    this.telephone = '+216';
    this.email = '';
    this.randonneeChoisie = '';
    this.lieuRandonnee = '';
    this.prixRandonnee = 0;
    this.placesDisponibles = 0;
    
    // Date par défaut : demain
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.dateRandonnee = tomorrow;
    
    this.accepteConditions = false;
    this.messageConfirmation = '';
    this.reservationActive = false;
    this.reservationData = null;
  }

  // Vérifier si la date est valide (pas dans le passé)
  isDateValide(): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const selectedDate = new Date(this.dateRandonnee);
    selectedDate.setHours(0, 0, 0, 0);
    
    return selectedDate >= today;
  }

  // Calculer les jours restants
  getJoursRestants(): number {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const randonneeDate = new Date(this.dateRandonnee);
    randonneeDate.setHours(0, 0, 0, 0);
    
    const diffTime = randonneeDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  // Formater la date pour l'affichage
  formatDate(date: Date): string {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}