import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CharacterService } from '../../services/character.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-character-detail',
  standalone: true,
  styleUrls: ['./character-detail.css'],
  imports: [CommonModule],
  templateUrl: './character-detail.html'
})
export class CharacterDetailComponent {

  private route = inject(ActivatedRoute);
  private service = inject(CharacterService);

  character = this.service.getById(this.route.snapshot.paramMap.get('id')!);
}