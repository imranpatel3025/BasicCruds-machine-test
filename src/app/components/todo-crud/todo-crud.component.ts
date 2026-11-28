import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { todosArr } from 'src/app/const/todo.data';
import { Itodo } from 'src/app/model/todo.model';
import { SnackBarService } from 'src/app/service/snack-bar.service';
import { UuidService } from 'src/app/service/uuid.service';

@Component({
  selector: 'app-todo-crud',
  templateUrl: './todo-crud.component.html',
  styleUrls: ['./todo-crud.component.scss']
})
export class TodoCrudComponent implements OnInit {

  @ViewChild('todoNameRef') todoNameRef!: ElementRef<HTMLInputElement>
  @ViewChild('todoStatusRef') todoStatusRef!: ElementRef<HTMLInputElement>
  todosArr: Array<Itodo> = todosArr

  isInEditMode: boolean = false

  updateId: string = ''
  constructor(private _uuid: UuidService,
    private _snackBar: SnackBarService
  ) { }

  ngOnInit(): void { }

  onAddTodo() {
    let newObj: Itodo = {
      todoName: this.todoNameRef.nativeElement.value,
      isCompleted: this.todoStatusRef.nativeElement.value == 'yes',
      todoId: this._uuid.getUUid()
    }
    todosArr.unshift(newObj)
    this._snackBar.successSnackBar(`The New Todo Added Successfully!!!`)
    this.todoNameRef.nativeElement.value = ''
    this.todoStatusRef.nativeElement.value = 'yes'
  }

  onEdit(todo: Itodo) {
    // console.log(todo)
    this.todoNameRef.nativeElement.value = todo.todoName
    this.todoStatusRef.nativeElement.value = todo.isCompleted ? 'yes' : 'no'
    this.updateId = todo.todoId
    this.isInEditMode = true
  }

  onUpdate() {
    let updatedObj: Itodo = {
      todoName: this.todoNameRef.nativeElement.value,
      isCompleted: this.todoStatusRef.nativeElement.value == 'yes',
      todoId: this.updateId
    }
    // console.log(updatedObj)
    let updateIndex = todosArr.findIndex(t => t.todoId === this.updateId)
    todosArr[updateIndex] = updatedObj

    this.todoNameRef.nativeElement.value = ''
    this.todoStatusRef.nativeElement.value = 'yes'
  }

  onChange(todo: Itodo){
    todo.isCompleted = !todo.isCompleted
    this._snackBar.successSnackBar(`${todo.isCompleted ? 'Skill is Completed Successfully !!!' : 'Skill is InCompleted  !!!'}`)
  }

  onRemove(removeId : string){
    let getConfirm = confirm(`Are You sure, you want to Remove with id ${removeId}`)
    if(getConfirm){
      let removeIndex = todosArr.findIndex(t => t.todoId === removeId)
      todosArr.splice(removeIndex, 1)
      this._snackBar.successSnackBar(`Todo with id ${removeId} is Removed Successfully !!!`)
    }
  }

}
