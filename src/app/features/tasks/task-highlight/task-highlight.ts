import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-task-highlight',
  imports: [],
  templateUrl: './task-highlight.html',
  styleUrl: './task-highlight.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskHighlight {
  @Input() title: string = '';
}
