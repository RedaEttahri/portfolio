import { Injectable, signal } from '@angular/core';

export type Language = 'fr' | 'en';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  currentLang = signal<Language>('fr');

  private translations: Record<Language, Record<string, string>> = {
    fr: {
      // Header
      'nav.about': 'À propos',
      'nav.skills': 'Compétences',
      'nav.experiences': 'Expériences',
      'nav.contact': 'Contact',
      'nav.resume': 'CV',

      // Main
      'main.hello': 'Bonjour! Je suis',
      'main.role': 'Développeur Full-Stack',
      'main.description': 'Créer des solutions élégantes pour des problèmes complexes avec les technologies modernes.',
      'main.contact': 'Me Contacter',
      'main.projects': 'Voir Projets',
      'main.comment': '// Ingénieur Logiciel',

      // About
      'about.title': 'À Propos',
      'about.bio': 'Bio',
      'about.bio.text': 'Étudiant en ingénierie logicielle passionné par la création de solutions innovantes. Spécialisé dans le développement full-stack, je combine expertise technique et résolution créative de problèmes pour créer des applications centrées sur l\'utilisateur.',
      'about.education': 'Formation',
      'about.education.school': 'École d\'Ingénierie et d\'Informatique',

      // Skills
      'skills.title': 'Compétences',
      'skills.description': 'J\'ai travaillé avec une gamme de technologies dans le monde du développement web, du frontend au backend et tout ce qui se trouve entre les deux.',

      // Experiences
      'experiences.title': 'Expériences',
      'experiences.internships': 'Stages Professionnels',
      'experiences.projects': 'Projets Académiques',

      // Footer
      'footer.title': 'Me Contacter',
      'footer.description': 'Je suis actuellement à la recherche d\'un stage de fin d\'études de 6 mois à partir de février 2026. N\'hésitez pas à me contacter !',
      'footer.phone': 'Téléphone',
      'footer.email': 'Email',
      'footer.location': 'Localisation',
      'footer.rights': 'Tous droits réservés.'
    },
    en: {
      // Header
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.experiences': 'Experiences',
      'nav.contact': 'Contact',
      'nav.resume': 'Resume',

      // Main
      'main.hello': 'Hello! I\'m',
      'main.role': 'Full-Stack Developer',
      'main.description': 'Building elegant solutions to complex problems with modern technologies.',
      'main.contact': 'Contact Me',
      'main.projects': 'View Projects',
      'main.comment': '// Software Engineer',

      // About
      'about.title': 'About Me',
      'about.bio': 'Bio',
      'about.bio.text': 'Software engineering student with a passion for creating innovative solutions. Specializing in full-stack development, I combine technical expertise with creative problem-solving to build user-centric applications.',
      'about.education': 'Education',
      'about.education.school': 'School of Engineering and Computer Science',

      // Skills
      'skills.title': 'Skills',
      'skills.description': 'I\'ve worked with a range of technologies in the web development world, from frontend to backend and everything in between.',

      // Experiences
      'experiences.title': 'Experiences',
      'experiences.internships': 'Professional Internships',
      'experiences.projects': 'Academic Projects',

      // Footer
      'footer.title': 'Get In Touch',
      'footer.description': 'I am currently looking for a 6-month end-of-studies internship starting February 2026. Feel free to contact me!',
      'footer.phone': 'Phone',
      'footer.email': 'Email',
      'footer.location': 'Location',
      'footer.rights': 'All rights reserved.'
    }
  };

  constructor() {
    const savedLang = localStorage.getItem('lang') as Language;
    if (savedLang && (savedLang === 'fr' || savedLang === 'en')) {
      this.currentLang.set(savedLang);
    }
  }

  toggleLanguage() {
    const newLang = this.currentLang() === 'fr' ? 'en' : 'fr';
    this.currentLang.set(newLang);
    localStorage.setItem('lang', newLang);
  }

  setLanguage(lang: Language) {
    this.currentLang.set(lang);
    localStorage.setItem('lang', lang);
  }

  t(key: string): string {
    return this.translations[this.currentLang()][key] || key;
  }
}
