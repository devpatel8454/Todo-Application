import { Component, OnInit } from '@angular/core';
import { TodoItem, Todoservice } from '../services/todoservice';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { single } from 'rxjs';
import { arrRemove } from 'rxjs/internal/util/arrRemove';
import { error } from 'node:console';
import { SearchTodoPipe } from '../pipes/search-todo-pipe';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, SearchTodoPipe],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css']
})
export class Todo implements OnInit {

  todolist: TodoItem[] = [];
  newTask: string = '';
  editingTaskId: boolean[] = [];
  isDarkMode : boolean = false;
  todoLoading : boolean = false;
  searchText : string = '';

  constructor(private todoservice: Todoservice) { }

  ngOnInit() {
    this.getTodo();
    this.loadTheme();
  }

  loadTheme(): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.isDarkMode = true;
      document.body.classList.add('dark-mode');
    } else {
      this.isDarkMode = false;
      document.body.classList.remove('dark-mode');
    }
  }
}

toggleTheme(): void {
  this.isDarkMode = !this.isDarkMode;

  if (typeof window !== 'undefined' && window.localStorage) {
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }

  document.body.classList.toggle('dark-mode', this.isDarkMode);
}

  getTodo() {
  this.todoLoading = true;
  this.todoservice.getTodo().subscribe({
    next: (data: TodoItem[]) => {
      this.todolist = data;
      this.todoLoading = false;
    },
    error: () => {
      this.todoLoading = false; // stop loading even on error
    }
  });
}


  addTask() {
    if (!this.newTask.trim()) return;

    const newTodo: TodoItem = {
      id: 0,
      todos: this.newTask,
      completed: false
    };

    this.todoservice.addTodo(newTodo).subscribe((data: TodoItem) => {
      if (data) {
        this.getTodo();
      }
      this.newTask = '';
    });
  }

  deleteTask(id: number) {
    this.todoservice.deleteTodo(id).subscribe((data: any) => {
      if (data) {
        this.getTodo();
      }
    });
  }

  toggleComplete(task: TodoItem) {
    this.todoservice.toggleComplete(task).subscribe((data: TodoItem) => {
      if (data) {
        // console.log(data);
        this.getTodo();
      }
    });
  }

  // selectedTodo(id : number){
  //   this.todoservice.getSelectTodo(id).subscribe((data:TodoItem)=>{
  //     console.log(data);
  //     this.newTask;
  //   })
  // }


  onUpdateTodo(todo: TodoItem) {
    this.editingTaskId[todo.id] = true;
  }


  onSaveTodo(todo: TodoItem) {
    this.editingTaskId[todo.id] = false;
    this.todoservice.updateTodo(todo).subscribe((data: TodoItem) => {
      if (data) {
        this.getTodo();
      }
    });
  }
}
