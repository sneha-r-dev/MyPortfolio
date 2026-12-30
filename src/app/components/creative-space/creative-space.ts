
import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-creative-space',
  imports: [],
  templateUrl: './creative-space.html',
  styleUrl: './creative-space.css',
})
export class CreativeSpace {

  category = '';
  categoryData: any = {};

  private pages: any = {
    'teaching-knowledge': {
      title: 'Teaching & Knowledge Sharing',
      subtitle: 'Sharing knowledge and helping others learn.',
      description: 'A space for programming tutorials, educational content and knowledge sharing.'
    },

    'video-editing': {
      title: 'Video Editing',
      subtitle: 'Bringing ideas and stories to life.',
      description: 'My video editing projects and visual storytelling experiments.'
    },

    'photography': {
      title: 'Photography',
      subtitle: 'Capturing moments and perspectives.',
      description: 'A collection of photographs from my experiences and travels.'
    },

    'trekking': {
      title: 'Trekking & Nature',
      subtitle: 'Exploring trails and discovering nature.',
      description: 'My trekking experiences, nature explorations and travel memories.'
    },

    'badminton': {
      title: 'Badminton',
      subtitle: 'Passion, practice and continuous improvement.',
      description: 'My badminton journey and experiences.'
    },

    'music': {
      title: 'Music & Audio',
      subtitle: 'Exploring music and creativity.',
      description: 'My guitar practice and musical interests.'
    },

    'books': {
      title: 'Books',
      subtitle: 'Discovering new ideas through reading.',
      description: 'My favourite reads and thoughts worth sharing.'
    },

    'sketching': {
      title: 'Sketching',
      subtitle: 'Expressing creativity through art.',
      description: 'My sketches, drawings and creative experiments.'
    }
  };

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.category = event.urlAfterRedirects.substring(1);
        this.categoryData = this.pages[this.category] || {};
      });
  }
}
