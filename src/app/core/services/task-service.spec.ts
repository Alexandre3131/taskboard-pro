import { TestBed } from '@angular/core/testing';

import { TaskService } from './task-service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

fdescribe('Task Service', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TaskService]
    });
    
    service = TestBed.inject(TaskService);
    service.clearTasks();
  });

  it('devrait être créé', () => {
      expect(service).toBeTruthy();
  });

  it('devrait ajouter une tâche', () => {
      service.addTask('Apprendre les tests');
      
      const tasks = service.getTasks();
      expect(tasks.length).toBe(1);
      expect(tasks[0].title).toBe('Apprendre les tests');
      expect(tasks[0].completed).toBe(false);
  });

  it('devrait supprimer une tâche', () => {
      service.addTask('Tâche temporaire');
      const taskId = service.getTasks()[0].id;
      
      service.deleteTask(taskId);
      
      expect(service.getTasks().length).toBe(0);
  });
});