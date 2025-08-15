import { Component, signal } from '@angular/core';
import { AnagramFinder } from './anagram-finder/anagram-finder';

@Component({
  selector: 'app-root',
  imports: [AnagramFinder],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Anagramma');
}
