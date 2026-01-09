import { ComponentFixture } from '@angular/core/testing';
import { TaskHighlight } from './task-highlight';
import { TestBed } from '@angular/core/testing';

describe('TaskHighlight', () => {
    let component: TaskHighlight;
    let fixture: ComponentFixture<TaskHighlight>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
        imports: [TaskHighlight]
        }).compileComponents();

        fixture = TestBed.createComponent(TaskHighlight);
        component = fixture.componentInstance;
    });

    it('devrait afficher le titre dans le DOM', () => {
        component.title = 'Ma tâche';
        
        fixture.detectChanges();

        const compiled = fixture.nativeElement;
        expect(compiled.querySelector('h3')?.textContent)
        .toContain('Ma tâche');
    });
});

fdescribe('TaskHighlight Component', () => {
  let component: TaskHighlight;
  let fixture: ComponentFixture<TaskHighlight>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskHighlight]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskHighlight);
    component = fixture.componentInstance;
  });

  it('devrait être créé', () => {
    expect(component).toBeTruthy();
  });

  it('devrait afficher le titre passé en @Input', () => {
    component.title = 'Apprendre Angular';
    
    fixture.detectChanges();
    
    const element = fixture.nativeElement;
    const p = element.querySelector('p');
    expect(p.textContent).toBe('Apprendre Angular');
  });

  it('devrait avoir un titre vide par défaut', () => {
    expect(component.title).toBe('');
  });
});