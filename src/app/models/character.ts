import { Equipment } from "./equipment";
import { Skill } from "./skill";
import { Spell } from "./spell";

export interface Character {
  id: string;
  name: string;
  attributes: Record<string, number>;
  skills: Skill[];
  spells: Spell[];
  equipment: Equipment[];
}