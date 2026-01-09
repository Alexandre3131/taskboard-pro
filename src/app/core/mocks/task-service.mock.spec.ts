import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TasksPage } from '../../features/tasks/tasks-page/tasks-page';
import { TaskService } from '../services/task-service';
import { BehaviorSubject, of } from 'rxjs'; // <--- 1. AJOUT DE 'of'
import { provideRouter } from '@angular/router'; // <--- 2. AJOUT DU ROUTER

class MockTaskService {
  private tasksSubject = new BehaviorSubject<any[]>([]);
  tasks$ = this.tasksSubject.asObservable();

  addTask(title: string) {
    const newTask = { id: 1, title, completed: false };
    const tasks = this.tasksSubject.value;
    this.tasksSubject.next([...tasks, newTask]);
    
    return of(newTask); 
  }

  deleteTask(id: number) {
  }
}

fdescribe('TasksPage avec Mock', () => {
  let component: TasksPage;
  let fixture: ComponentFixture<TasksPage>;
  let mockService: MockTaskService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasksPage],
      providers: [
        { provide: TaskService, useClass: MockTaskService },
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TasksPage);
    component = fixture.componentInstance;
    mockService = TestBed.inject(TaskService) as any;
    fixture.detectChanges();
  });

  it('devrait utiliser le mock pour ajouter une tâche', () => {
    component.addTask('Tâche mockée');

    mockService.tasks$.subscribe(tasks => {
      expect(tasks.length).toBe(1);
      expect(tasks[0].title).toBe('Tâche mockée');
    });
  });
});