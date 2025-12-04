import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule
  ],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss']
})
export class ContactComponent {
 
  nomComplet = 'Mariem Dridi';
  telephone = '+21621195418';
  facebookUrl = 'https://www.facebook.com/mariem.driidii/';
  email = 'zapamariem@gmail.com';
  poste = 'Responsable Agence de Randonnées de Bizerte';
  

  photoUrl = 'assets/images/wjhy.jpg';
  photoSecours = 'https://ui-avatars.com/api/?name=Mariem+Dridi&background=3f51b5&color=fff&size=200';
  // Méthodes d'action
  appeler() {
    // Ouvre l'application téléphone sur mobile
    window.open(`tel:${this.telephone}`, '_self');
  }
  
  ouvrirFacebook() {
    // Ouvre Facebook dans un nouvel onglet
    window.open(this.facebookUrl, '_blank');
  }
  
  envoyerEmail() {
    // Ouvre le client email
    window.open(`mailto:${this.email}?subject=Contact%20Agence%20Randonnées`, '_blank');
  }
  
  envoyerWhatsApp() {
    // Ouvre WhatsApp avec un message pré-rempli
    const message = encodeURIComponent('Bonjour Mariem, je souhaite obtenir des informations sur vos randonnées.');
    window.open(`https://wa.me/${this.telephone.replace('+', '')}?text=${message}`, '_blank');
  }
  
  copierTelephone() {
    // Copie le numéro dans le presse-papier
    navigator.clipboard.writeText(this.telephone)
      .then(() => alert('Numéro copié dans le presse-papier!'))
      .catch(err => console.error('Erreur de copie:', err));
  }
  constructor(){}
   onImageError(event: any) {
    console.log('Photo non trouvée, utilisation avatar');
    event.target.src = this.photoSecours;
  }
}
