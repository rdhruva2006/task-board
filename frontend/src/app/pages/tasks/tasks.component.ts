import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskService } from '../../core/services/task.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent implements OnInit {
  tasks: Task[] = [];
  loading = false;
  error = '';

  // form state
  editingId: string | null = null;
  form: Partial<Task> = { title: '', description: '', status: 'todo', dueDate: '' };

  constructor(
    private taskService: TaskService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchTasks();
  }

  fetchTasks(): void {
    this.loading = true;
    this.taskService.getAll().subscribe({
      next: (data) => {
        this.tasks = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load tasks.';
        this.loading = false;
      },
    });
  }

  resetForm(): void {
    this.editingId = null;
    this.form = { title: '', description: '', status: 'todo', dueDate: '' };
  }

  submit(): void {
    if (!this.form.title?.trim()) return;

    if (this.editingId) {
      this.taskService.update(this.editingId, this.form).subscribe(() => {
        this.fetchTasks();
        this.resetForm();
      });
    } else {
      this.taskService.create(this.form).subscribe(() => {
        this.fetchTasks();
        this.resetForm();
      });
    }
  }

  edit(task: Task): void {
    this.editingId = task._id ?? null;
    this.form = { ...task };
  }

  remove(id: string | undefined): void {
    if (!id) return;
    if (!confirm('Delete this task?')) return;
    this.taskService.delete(id).subscribe(() => this.fetchTasks());
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
