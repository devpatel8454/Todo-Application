import { Pipe, PipeTransform } from '@angular/core';
import { TodoItem } from '../services/todoservice';

@Pipe({
  name: 'searchTodo',
  standalone: true
})
export class SearchTodoPipe implements PipeTransform {

  transform(todo : TodoItem[] , searchTodo : string): TodoItem[] {
    if(!searchTodo){
      return todo;
    }
    const text = searchTodo.toLowerCase();
      return todo.filter(t =>{
        return t.todos.toLowerCase().includes(text);
      })
  }
}
