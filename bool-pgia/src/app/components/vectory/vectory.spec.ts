import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vectory } from './vectory';

describe('Vectory', () => {
  let component: Vectory;
  let fixture: ComponentFixture<Vectory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vectory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Vectory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
