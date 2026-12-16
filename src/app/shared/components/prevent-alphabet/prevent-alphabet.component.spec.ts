import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreventAlphabetComponent } from './prevent-alphabet.component';

describe('PreventAlphabetComponent', () => {
  let component: PreventAlphabetComponent;
  let fixture: ComponentFixture<PreventAlphabetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreventAlphabetComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreventAlphabetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
