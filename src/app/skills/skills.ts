import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../services/translation.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  translationService = inject(TranslationService);

  skillCategories = [
    {
      title: 'Programming Languages',
      icon: 'code',
      skills: ['JavaScript', 'Java', 'Python', 'TypeScript', 'HTML/CSS']
    },
    {
      title: 'Frontend Development',
      icon: 'layout',
      skills: ['React', 'React Native', 'Next.js', 'Tailwind CSS', 'Flutter']
    },
    {
      title: 'Backend Development',
      icon: 'server',
      skills: ['Node.js', 'Express.js', 'NestJS', 'Spring Boot', 'REST APIs']
    },
    {
      title: 'Databases',
      icon: 'database',
      skills: ['MongoDB', 'MySQL', 'Firebase', 'PostgreSQL', 'Redis']
    },
    {
      title: 'Tools & Technologies',
      icon: 'cpu',
      skills: ['Git', 'Vercel', 'Agile/Scrum']
    },
    {
      title: 'Design',
      icon: 'palette',
      skills: ['Figma', 'Adobe AI', 'UI/UX Design', 'Wireframing', 'Prototyping']
    }
  ];
}