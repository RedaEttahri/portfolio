import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../services/translation.service';

@Component({
  selector: 'app-experiences',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experiences.html',
  styleUrl: './experiences.css',
})
export class Experiences {
  translationService = inject(TranslationService);

  workExperiences = [
    {
      company: 'Allianz Maroc',
      role: 'Stage - Développeur Full-Stack',
      period: 'Juillet 2025 - Août 2025',
      description: "Projet d'extraction de données Full-Stack utilisant Spring Boot et Next.js.",
      tech: ['Spring Boot', 'Next.js', 'Java']
    },
    {
      company: 'Powertech Empire',
      role: 'Stage - Développeur Web',
      period: 'Juillet 2024',
      description: 'Développement d\'un site web de questionnaires interactifs.',
      tech: ['HTML', 'CSS', 'Python']
    }
  ];

  academicProjects = [
    {
      title: 'Plateforme E-Learning Intelligente',
      role: 'Projet de Fin d\'Année (PFA)',
      description: 'LMS avec moteur d\'IA pour personnaliser le parcours pédagogique.',
      tech: ['Django', 'Next.js', 'Python (ML)', 'Tailwind CSS']
    },
    {
      title: 'EMSI Smart Presence',
      role: 'Gestion Mobile des Absences',
      description: 'Application native géolocalisée intégrant l\'IA générative (Gemini).',
      tech: ['Android', 'Firebase', 'Gemini API', 'Scrum']
    }
  ];
}