import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { blogsArr } from 'src/app/const/blog.data';
import { todosArr } from 'src/app/const/todo.data';
import { Iblog } from 'src/app/model/blog.model';
import { SnackBarService } from 'src/app/service/snack-bar.service';
import { UuidService } from 'src/app/service/uuid.service';

@Component({
  selector: 'app-blog-crud',
  templateUrl: './blog-crud.component.html',
  styleUrls: ['./blog-crud.component.scss']
})
export class BlogCrudComponent implements OnInit {
  @ViewChild('titleRef') titleRef! : ElementRef<HTMLInputElement>
  @ViewChild('contentRef') contentRef! : ElementRef<HTMLInputElement>

  blogsArr : Array<Iblog> = blogsArr

  isInEditMode: boolean = false

  updateId : string = ''
  constructor( private _uuid : UuidService,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
  }

  onAddBlog(){
    let newObj: Iblog = {
      title : this.titleRef.nativeElement.value,
      body : this.contentRef.nativeElement.value,
      id : this._uuid.getUUid()
    } 

    blogsArr.unshift(newObj)
    this._snackBar.successSnackBar(`New Blog is Added Successfully !!!`)
    this.titleRef.nativeElement.value =''
    this.contentRef.nativeElement.value =''
  }

  onEdit(blog : Iblog){
    this.titleRef.nativeElement.value = blog.title
    this.contentRef.nativeElement.value = blog.body 
    this.updateId = blog.id

    this.isInEditMode =  true
  }
  
  onUpdate(){
    let updatedObj: Iblog = {
      title : this.titleRef.nativeElement.value,
      body : this.contentRef.nativeElement.value,
      id : this.updateId
    }

    let updateIndex = blogsArr.findIndex(b => b.id === this.updateId)

    blogsArr[updateIndex] = updatedObj

    this.titleRef.nativeElement.value =''
    this.contentRef.nativeElement.value =''
    this._snackBar.successSnackBar(`Blog with id ${this.updateId} is Updated successfully !!!`)
  }

  onDelete(removeId : string){
    let getConfirm = confirm(`Are you sure, you want to remove with id ${removeId}`)
    if(getConfirm){
      let removeIdex = blogsArr.findIndex(b => b.id === removeId)
      blogsArr.splice(removeIdex, 1)
    this._snackBar.successSnackBar(`Blog with id ${removeId} is Removed successfully !!!`)

    }
  }

}
