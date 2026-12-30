import { Routes } from '@angular/router';

import { Introduction } from './components/introduction/introduction';
import { About } from './components/about/about';
import { Teaching } from './components/creative-space/teaching/teaching';
import { VideoEditing } from './components/creative-space/video-editing/video-editing';
import { Photography } from './components/creative-space/photography/photography';
import { Trekking } from './components/creative-space/trekking/trekking';
import { Music } from './components/creative-space/music/music';
import { Blogs } from './components/blogs/blogs';
import {Contact } from './components/contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: Introduction
  },
  {
    path: 'about',
    component: About
  },
  {
    path: 'blogs',
    component: Blogs
  },
   {
    path: 'contact',
    component: Contact
  },
  {
    path: 'teaching',
    component: Teaching
  },
  {
    path: 'video-editing',
    component: VideoEditing
  },
  {
    path: 'photography',
    component: Photography
  },
  {
    path: 'trekking',
    component: Trekking
  },
  {
    path: 'music',
    component: Music
  },
  {
    path: '**',
    redirectTo: ''
  }
];
