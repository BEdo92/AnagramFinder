import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AnagramService, AnagramResult } from '../services/anagram';

@Component({
  selector: 'app-anagram-finder',
  imports: [CommonModule, FormsModule],
  templateUrl: './anagram-finder.html',
  styleUrl: './anagram-finder.css'
})
export class AnagramFinder {
  searchWord = signal('');
  isLoading = signal(false);
  result = signal<AnagramResult | null>(null);
  error = signal<string | null>(null);
  validationError = signal<string | null>(null);

  constructor(private anagramService: AnagramService) {}

  private validateHungarianWord(word: string): string | null {
    if (!word) {
      return 'Please enter a word';
    }

    if (word.length !== 5) {
      return 'The word must be exactly 5 characters long';
    }

    // Check for numbers specifically
    if (/\d/.test(word)) {
      return 'Numbers are not allowed. Please use only Hungarian letters.';
    }

    // Check for other invalid characters (symbols, punctuation, etc.)
    const hungarianRegex = /^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]+$/;
    if (!hungarianRegex.test(word)) {
      return 'Only Hungarian letters are allowed (a-z, áéíóöőúüű)';
    }

    return null;
  }

  onSearch() {
    const word = this.searchWord().trim();
    const validationError = this.validateHungarianWord(word);
    
    this.validationError.set(validationError);
    
    if (validationError) {
      this.error.set(null);
      this.result.set(null);
      return;
    }

    this.isLoading.set(true);
    this.error.set(null);
    this.result.set(null);
    this.validationError.set(null);

    this.anagramService.getAnagrams(word).subscribe({
      next: (result) => {
        this.result.set(result);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Error fetching anagrams. Please try again.');
        this.isLoading.set(false);
        console.error('Error:', err);
      }
    });
  }

  onWordChange(event: Event) {
    const target = event.target as HTMLInputElement;
    const newWord = target.value;
    this.searchWord.set(newWord);
    
    // Show validation error immediately as user types
    const validationError = this.validateHungarianWord(newWord.trim());
    this.validationError.set(validationError);
    
    // Clear results when input changes
    if (this.result()) {
      this.result.set(null);
    }
  }

  isFormValid(): boolean {
    const word = this.searchWord().trim();
    return this.validateHungarianWord(word) === null;
  }
}
