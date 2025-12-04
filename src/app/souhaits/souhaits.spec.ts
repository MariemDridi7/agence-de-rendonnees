import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Souhaits } from './souhaits';

describe('Souhaits', () => {
  let component: Souhaits;
  let fixture: ComponentFixture<Souhaits>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Souhaits]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Souhaits);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
