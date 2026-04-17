import { ComponentFixture, TestBed } from '@angular/core/testing';


describe('CharacterDetail', () => {
  let component: CharacterData;
  let fixture: ComponentFixture<CharacterData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharacterData],
    }).compileComponents();

    fixture = TestBed.createComponent(CharacterData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
