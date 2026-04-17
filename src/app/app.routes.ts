import { Routes } from '@angular/router';
import { CharacterList } from './pages/character-list/character-list';
import { CharacterCreate} from './pages/character-create/character-create';
import { CharacterDetailComponent } from './pages/character-detail/character-detail';

export const routes: Routes = [
  { path: '', component: CharacterList },
  { path: 'create', component: CharacterCreate },
  { path: 'character/:id', component: CharacterDetailComponent },
  { path: 'character/:id/edit', component: CharacterCreate }
];