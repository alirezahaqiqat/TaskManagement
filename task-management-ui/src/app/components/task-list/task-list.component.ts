
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {

  tasks: Task[] = [];

  newTask: Task = {
    id: 0,
    title: '',
    description: '',
    duration: 0,
    status: 'Pending'
  };

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data;
      },
      error: (error) => {
        console.error('Error loading tasks:', error);
      }
    });
  }

  addTask(): void {
    if (!this.newTask.title.trim()) {
      return;
    }

    this.taskService.addTask(this.newTask).subscribe({
      next: () => {
        this.loadTasks();
        this.resetForm();
      },
      error: (error) => {
        console.error('Error adding task:', error);
      }
    });
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (error) => {
        console.error('Error deleting task:', error);
      }
    });
  }

  resetForm(): void {
    this.newTask = {
      id: 0,
      title: '',
      description: '',
      duration: 0,
      status: 'Pending'
    };
  }
}
