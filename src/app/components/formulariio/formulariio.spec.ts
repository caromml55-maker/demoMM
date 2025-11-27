import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Formulariio } from './formulariio';

describe('Formulariio', () => {
  let component: Formulariio;
  let fixture: ComponentFixture<Formulariio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Formulariio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Formulariio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
