import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskItem } from '../../../core/services/task-service';

@Component({
  selector: 'app-task-edit',
  imports: [],
  templateUrl: './task-edit.html',
  styleUrl: './task-edit.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskEdit {
  @Input() task!: TaskItem;

  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  onSave(newTitle: string) {
    if (!newTitle.trim()) {
      return;
    }
    this.save.emit({ id: this.task.id, title: newTitle });
  }

  onCancel() {
    this.cancel.emit();
  }
}
