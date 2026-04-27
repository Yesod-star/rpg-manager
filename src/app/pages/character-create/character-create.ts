import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormArray, FormGroup } from '@angular/forms';
import { CharacterService } from '../../services/character.service';
import { ActivatedRoute } from '@angular/router';
import { inject } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-character-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './character-create.html',
  styleUrls: ['./character-create.css']
})
export class CharacterCreate implements OnInit {

  private route = inject(ActivatedRoute);

  editingId: string | null = null;

  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: CharacterService
  ) {
    this.form = this.fb.group({
      name: [''],
      attributes: this.fb.array([]),
      skills: this.fb.array([]),
      spells: this.fb.array([]),
      equipment: this.fb.array([])
    });
  }

  asFormGroup(control: AbstractControl): FormGroup {
    return control as FormGroup;
  }

  // ✅ Moved from constructor to ngOnInit for proper lifecycle timing
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.editingId = id;
      const character = this.service.getById(id);
      console.log(character)

      if (character) {
        this.form.patchValue({ name: character.name });

        // ✅ Load attributes
        Object.entries(character.attributes).forEach(([key, value]) => {
          this.attributes.push(this.fb.group({ key: [key], value: [value] }));
        });

        // ✅ Load skills (was missing)
        (character.skills ?? []).forEach((s: any) => {
          this.skills.push(this.fb.group({
            name: [s.name],
            description: [s.description],
          }));
        });

        // ✅ Load spells (was missing)
        (character.spells ?? []).forEach((s: any) => {
          this.spells.push(this.fb.group({
            name: [s.name],
            description: [s.description],
            cost: [s.cost]
          }));
        });

        // ✅ Load equipment (was missing)
        (character.equipment ?? []).forEach((e: any) => {
          this.equipment.push(this.fb.group({
            name: [e.name],
            description: [e.description],
            damage: [e.damage]
          }));
        });
      }
    }
  }

  get attributes(): FormArray {
    return this.form.get('attributes') as FormArray;
  }

  get skills(): FormArray {
    return this.form.get('skills') as FormArray;
  }

  get spells(): FormArray {
    return this.form.get('spells') as FormArray;
  }

  get equipment(): FormArray {
    return this.form.get('equipment') as FormArray;
  }

  addAttribute() {
    this.attributes.push(this.fb.group({ key: [''], value: [0] }));
  }

  addSkill() {
    this.skills.push(this.fb.group({ name: [''], description: [''] }));
  }

  addSpell() {
    this.spells.push(this.fb.group({ name: [''], description: [''], cost: ['0'], }));
  }

  addEquipment() {
    this.equipment.push(this.fb.group({
      name: [''],
      description: [''],
      damage: ['']
    }));
  }


  removeAttribute(i: number) { this.attributes.removeAt(i); }
  removeSkill(i: number) { this.skills.removeAt(i); }
  removeSpell(i: number) { this.spells.removeAt(i); }
  removeEquipment(i: number) { this.equipment.removeAt(i); }

  save() {
    const value = this.form.value;

    const attrs: Record<string, number> = {};
    value.attributes?.forEach((a: any) => {
      if (a?.key) attrs[a.key] = a.value;
    });

    const character = {
      id: this.editingId ?? crypto.randomUUID(),
      name: value.name || 'Sem nome',
      attributes: attrs,
      skills: value.skills ?? [],
      spells: value.spells ?? [],
      equipment: value.equipment ?? []
    };

    if (this.editingId) {
      this.service.update(character);
    } else {
      this.service.add(character);
    }

    // ✅ Reset editingId after save (was missing)
    this.editingId = null;

    this.form.reset();
    this.attributes.clear();
    this.skills.clear();
    this.spells.clear();
    this.equipment.clear();
  }
}