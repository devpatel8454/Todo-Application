import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
import { combineLatest, Observable } from 'rxjs';

export interface TodoItem {
  id : number;
  todos : string;
  completed : boolean;
}

@Injectable({
  providedIn: 'root'
})
export class Todoservice {
  http = inject(HttpClient);
   
  apiurl = "http://localhost:5090/api/TodosAPI";

  getTodo():Observable<TodoItem[]>{
    return this.http.get<TodoItem[]>(this.apiurl);
  }

  addTodo(todo : TodoItem):Observable<TodoItem>{
    return this.http.post<TodoItem>(this.apiurl,todo);
  }

  deleteTodo(id : number):Observable<any>{
    return this.http.delete<any>(`${this.apiurl}/${id}`);
  }

  toggleComplete(todo: TodoItem):Observable<TodoItem> {
    const updateTodo = {...todo , completed : !todo.completed }
    return this.http.put<TodoItem>(`${this.apiurl}/${todo.id}`, updateTodo);
  }

  // getSelectTodo(id: number): Observable<TodoItem> {
  //   return this.http.get<TodoItem>(`${this.apiurl}/${id}`);
  // }


  updateTodo(todo : TodoItem ):Observable<TodoItem>{
    return this.http.put<TodoItem>(`${this.apiurl}/${todo.id}`, todo);
  }

}
