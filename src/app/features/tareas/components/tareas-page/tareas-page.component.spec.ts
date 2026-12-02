import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TareasPageComponent } from './tareas-page.component';

describe('TareasPageComponent', () => {
  let component: TareasPageComponent;
  let fixture: ComponentFixture<TareasPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TareasPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TareasPageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
