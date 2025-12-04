import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { RandonneeService, Randonnee } from '../services/randonnee.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [CommonModule,
    MatCardModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule],
  templateUrl: './accueil.html',
  styleUrl: './accueil.scss',
})
export class Accueil implements OnInit {
  randonnees: Randonnee[] = [];
  constructor(
    private randonneeService: RandonneeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.randonnees = this.randonneeService.getRandonnees();
  }

  reserver(randonneeId: number): void {
    this.router.navigate(['/inscription', randonneeId]);
  }

  getBackgroundColor(places: number): string {
    if (places < 3) return '#ff4444';
    if (places < 6) return '#ffbb33';
    return '#00C851';
  }
}