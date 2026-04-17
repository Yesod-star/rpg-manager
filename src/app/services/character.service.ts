import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Character } from '../models/character';

const STORAGE_KEY = 'rpg_characters';

@Injectable({
  providedIn: 'root'
})
export class CharacterService {

  private charactersSubject = new BehaviorSubject<Character[]>([]);
  characters$ = this.charactersSubject.asObservable();

  constructor() {
    this.load();
  }

  add(character: Character) {
    const updated = [...this.charactersSubject.value, character];

    this.charactersSubject.next(updated);
    this.save(updated);
  }

  private save(data: Character[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  private load() {
    const data = localStorage.getItem(STORAGE_KEY);

    if (data) {
      this.charactersSubject.next(JSON.parse(data));
    }
  }

  getById(id: string) {
  return this.charactersSubject.value.find(c => c.id === id);
}

update(updatedCharacter: Character) {
  const updated = this.charactersSubject.value.map(c =>
    c.id === updatedCharacter.id ? updatedCharacter : c
  );

  this.charactersSubject.next(updated);
  this.save(updated);
}

remove(id: string) {
  const updated = this.charactersSubject.value.filter(c => c.id !== id);

  this.charactersSubject.next(updated);
  this.save(updated);
}
}