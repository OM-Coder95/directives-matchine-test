import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreventDobuleClickComponent } from './prevent-dobule-click.component';

describe('PreventDobuleClickComponent', () => {
  let component: PreventDobuleClickComponent;
  let fixture: ComponentFixture<PreventDobuleClickComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreventDobuleClickComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreventDobuleClickComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
