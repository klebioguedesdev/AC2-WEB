import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reserva } from './reserva.component';

describe('Reserva', () => {
  let component: Reserva;
  let fixture: ComponentFixture<Reserva>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Reserva]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Reserva);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
