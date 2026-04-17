import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CharacterService } from '../../services/character.service';
import { BehaviorSubject } from 'rxjs';
import { Character } from '../../models/character';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-character-list',
  styleUrls: ['./character-list.css'],
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './character-list.html'
})
export class CharacterList {

private charactersSubject = new BehaviorSubject<Character[]>([]);

  characters$;

  constructor(private service: CharacterService) {
    this.characters$ = this.service.characters$;
  }


  delete(id: string) {
    this.service.remove(id);
  }
}