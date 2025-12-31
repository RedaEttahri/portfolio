import { Component, inject } from '@angular/core';
import { TranslationService } from '../services/translation.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  translationService = inject(TranslationService);

  // Coordonnées extraites du CV [cite: 2, 3, 4, 5]
  contactInfo = {
    phone: '0707751216',
    email: 'ettahri2002@gmail.com',
    location: 'Casablanca, Maroc',
    linkedin: 'https://www.linkedin.com/in/reda-et-tahri-247a9a300/'
  };
}