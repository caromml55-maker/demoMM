import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonajesSimpson } from './personajes-simpson';

describe('PersonajesSimpson', () => {
  let component: PersonajesSimpson;
  let fixture: ComponentFixture<PersonajesSimpson>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonajesSimpson]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PersonajesSimpson);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
