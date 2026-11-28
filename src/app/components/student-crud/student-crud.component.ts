import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { findIndex } from 'rxjs';
import { students } from 'src/app/const/sudent.data';
import { Istudent } from 'src/app/model/student.model';
import { SnackBarService } from 'src/app/service/snack-bar.service';
import { UuidService } from 'src/app/service/uuid.service';

@Component({
  selector: 'app-student-crud',
  templateUrl: './student-crud.component.html',
  styleUrls: ['./student-crud.component.scss']
})
export class StudentCrudComponent implements OnInit {

  @ViewChild('fnameRef') fnameRef!: ElementRef<HTMLInputElement>
  @ViewChild('lnameRef') lnameRef!: ElementRef<HTMLInputElement>
  @ViewChild('ageRef') ageRef!: ElementRef<HTMLInputElement>
  @ViewChild('emailRef') emailRef!: ElementRef<HTMLInputElement>
  @ViewChild('isActiveRef') isActiveRef!: ElementRef<HTMLInputElement>
  @ViewChild('nickNameRef') nickNameRef!: ElementRef<HTMLInputElement>
  @ViewChild('contactRef') contactRef!: ElementRef<HTMLInputElement>

  isInEditMode: boolean = false

  studentArr: Array<Istudent> = students
  constructor(private _uuid: UuidService,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void { }

    updatedId: string = ''

  onAddStd() {
    let newObj: Istudent = {
      fname: this.fnameRef.nativeElement.value,
      lname: this.lnameRef.nativeElement.value,
      age: +this.ageRef.nativeElement.value,
      email: this.emailRef.nativeElement.value,
      isactive: this.isActiveRef.nativeElement.value == 'yes',
      nickname: this.nickNameRef.nativeElement.value,
      contact: this.contactRef.nativeElement.value,
      id: this._uuid.getUUid()
    }

    this.studentArr.unshift(newObj)

    this._snackBar.successSnackBar(`New Student Added Successfully !!!`)

    this.fnameRef.nativeElement.value = ''
    this.lnameRef.nativeElement.value = ''
    this.ageRef.nativeElement.value = ''
    this.emailRef.nativeElement.value = ''
    this.isActiveRef.nativeElement.value = ''
    this.nickNameRef.nativeElement.value = ''
    this.contactRef.nativeElement.value = ''
  }


  onEdit(std : Istudent){
    this.fnameRef.nativeElement.value = std.fname;
    this.lnameRef.nativeElement.value = std.lname;
    this.ageRef.nativeElement.value = std.age.toString();
    this.emailRef.nativeElement.value = std.email;
    this.isActiveRef.nativeElement.value = std.isactive ? 'yes' : 'no';
    this.nickNameRef.nativeElement.value = std.nickname;
    this.contactRef.nativeElement.value = std.contact;

    this.updatedId = std.id
    this.isInEditMode = true
  }

  onUpdate(){
    let updateObj: Istudent ={
      fname: this.fnameRef.nativeElement.value,
      lname: this.lnameRef.nativeElement.value,
      age: +this.ageRef.nativeElement.value,
      email: this.emailRef.nativeElement.value,
      isactive: this.isActiveRef.nativeElement.value == 'yes',
      nickname: this.nickNameRef.nativeElement.value,
      contact: this.contactRef.nativeElement.value,
      id: this.updatedId
    }

    let updateIndex = students.findIndex(s => s.id === this.updatedId)
    students[updateIndex] = updateObj

    this.isInEditMode = false

    this._snackBar.successSnackBar(`Student with id ${this.updatedId} is Updated Successfully !!!`)

    this.fnameRef.nativeElement.value = ''
    this.lnameRef.nativeElement.value = ''
    this.ageRef.nativeElement.value = ''
    this.emailRef.nativeElement.value = ''
    this.isActiveRef.nativeElement.value = ''
    this.nickNameRef.nativeElement.value = ''
    this.contactRef.nativeElement.value = ''
  }

  onRemove(removeId : string){
    let getConfirm = confirm(`Are You Sure, You want to Remove Student with id ${removeId}`)
    if(getConfirm){
      let getIndex = students.findIndex(s => s.id === removeId)
      students.splice(getIndex, 1)

      this._snackBar.successSnackBar(`Student with id ${removeId} is Removed Succsessfully !!!`)
    }
  }











}
