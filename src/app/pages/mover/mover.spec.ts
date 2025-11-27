import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mover } from './mover';

describe('Mover', () => {
  let component: Mover;
  let fixture: ComponentFixture<Mover>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mover]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mover);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
