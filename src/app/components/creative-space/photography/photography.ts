import {
  Component,
  AfterViewInit,
  OnDestroy
} from '@angular/core';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

@Component({
  selector: 'app-photography',
  standalone: true,
  imports: [],
  templateUrl: './photography.html',
  styleUrl: './photography.css',
})
export class Photography implements AfterViewInit, OnDestroy {

  private player: any;
  private destroyed = false;

  ngAfterViewInit(): void {
    this.loadYouTubeAPI();
  }

  // Load YouTube IFrame API
  private loadYouTubeAPI(): void {

    if (window.YT?.Player) {
      this.createPlayer();
      return;
    }

    window.onYouTubeIframeAPIReady = () => {
      if (!this.destroyed) {
        this.createPlayer();
      }
    };

    if (!document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    )) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(script);
    }
  }

  // Create YouTube player
  private createPlayer(): void {

    this.player = new window.YT.Player('youtubePlayer', {

      videoId: 'M6G2OdIzLkU',

      playerVars: {
        autoplay: 0,
        controls: 1,
        playsinline: 1,
        rel: 0,
        origin: window.location.origin
      },

      events: {
        onReady: () => {
          console.log('YouTube Player Ready');
        },

        onError: (event: any) => {
          console.error('YouTube Player Error:', event.data);
        }
      }
    });
  }

  // Scroll to story section
  scrollToStory(): void {
    document.getElementById('photo-stories')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  // Scroll to gallery section
  scrollToGallery(): void {
    document.getElementById('photo-gallery')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  // Destroy player when component is removed
  ngOnDestroy(): void {

    this.destroyed = true;

    if (this.player) {
      this.player.destroy();
    }
  }
}
