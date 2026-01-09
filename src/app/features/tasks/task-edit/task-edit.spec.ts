import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskEdit } from './task-edit';

fdescribe('TaskEditComponent', () => {
  let component: TaskEdit;
  let fixture: ComponentFixture<TaskEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskEdit]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskEdit);
    component = fixture.componentInstance;
    component.task = { id: 1, title: 'Tâche initiale', completed: false };
    fixture.detectChanges();
  });

  it('devrait émettre save avec les bonnes données', () => {
    let savedData: any;
    
    component.save.subscribe((data) => {
      savedData = data;
    });

    component.onSave('Nouvelle tâche');

    expect(savedData.id).toBe(1);
    expect(savedData.title).toBe('Nouvelle tâche');
  });

  it('devrait émettre cancel quand on annule', () => {
    let cancelled = false;

    component.cancel.subscribe(() => {
      cancelled = true;
    });

    component.onCancel();

    expect(cancelled).toBe(true);
  });

  it('ne devrait pas émettre save si le titre est vide', () => {
    let emitted = false;
    
    component.save.subscribe(() => {
      emitted = true;
    });

    component.onSave('   '); 

    expect(emitted).toBe(false);
  });
});