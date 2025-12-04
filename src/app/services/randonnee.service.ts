import { Injectable } from '@angular/core';

export interface Randonnee {
  id: number;
  titre: string;
  lieu: string;
  date: string;
  prix: number;
  placesDisponibles: number;
  description: string;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class RandonneeService {
  private randonnees: Randonnee[] = [
    {
      id: 1,
      titre: 'Randonnée vers Tabarka',
      lieu: 'Ain Drahem',
      date: '2025-01-11',
      prix: 150,
      placesDisponibles: 8,
      description: 'PROGRAMME COMPLET - découvrir l\'expérience des chutes de neige',
      imageUrl: 'https://images.unsplash.com/photo-1501554728187-ce583db33af7?w=500'
    },
    {
      id: 2,
      titre: 'Randonnée vers Tozeur',
      lieu: 'Tozeur',
      date: '2024-06-20',
      prix: 180,
      placesDisponibles: 12,
      description: 'Découverte des oasis du désert tunisien',
      imageUrl: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=500'
    },
    {
      id: 3,
      titre: 'Randonnée vers Matmata',
      lieu: 'Matmata',
      date: '2024-06-25',
      prix: 150,
      placesDisponibles: 6,
      description: 'Visite des habitations troglodytes',
      imageUrl: 'https://images.unsplash.com/photo-1521336575822-6da63fb45455?w=500'
    },
    {
      id: 4,
      titre: 'Randonnée vers Chenini',
      lieu: 'Chenini',
      date: '2024-07-01',
      prix: 130,
      placesDisponibles: 10,
      description: 'Exploration du village berbère historique',
      imageUrl: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=500'
    },
    {
      id: 5,
      titre: 'Randonnée vers Toujane',
      lieu: 'Toujane',
      date: '2024-07-05',
      prix: 110,
      placesDisponibles: 15,
      description: 'Randonnée culturelle dans les montagnes',
      imageUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500'
    },
    {
      id: 6,
      titre: 'Randonnée vers Bizerte',
      lieu: 'Bizerte',
      date: '2025-12-10',
      prix: 100,
      placesDisponibles: 20,
      description: 'Randonnée côtière et visite du vieux port',
      imageUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=500'
    }
  ];

  // Récupérer toutes les randonnées
  getRandonnees(): Randonnee[] {
    return this.randonnees;
  }

  // Récupérer une randonnée par ID
  getRandonneeById(id: number): Randonnee | undefined {
    return this.randonnees.find(r => r.id === id);
  }

  // Réserver une place (décrémente le nombre de places disponibles)
  reserverPlace(id: number): boolean {
    const randonnee = this.randonnees.find(r => r.id === id);
    if (randonnee && randonnee.placesDisponibles > 0) {
      randonnee.placesDisponibles--;
      return true;
    }
    return false;
  }
}