import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { moviesArr } from 'src/app/const/movie.data';
import { ImoviesArr } from 'src/app/model/movie.model';
import { Istudent } from 'src/app/model/student.model';
import { SnackBarService } from 'src/app/service/snack-bar.service';
import { UuidService } from 'src/app/service/uuid.service';

@Component({
  selector: 'app-movie-crud',
  templateUrl: './movie-crud.component.html',
  styleUrls: ['./movie-crud.component.scss']
})
export class MovieCrudComponent implements OnInit {

  @ViewChild('nameRef') nameRef!: ElementRef<HTMLInputElement>
  @ViewChild('urlRef') urlRef!: ElementRef<HTMLInputElement>
  @ViewChild('genreRef') genreRef!: ElementRef<HTMLInputElement>
  @ViewChild('languageRef') languageRef!: ElementRef<HTMLInputElement>
  @ViewChild('ratingRef') ratingRef!: ElementRef<HTMLInputElement>
  @ViewChild('releaseDateRef') releaseDateRef!: ElementRef<HTMLInputElement>
  @ViewChild('descriptionRef') descriptionRef!: ElementRef<HTMLInputElement>

  isInEditMode: boolean = false


  updateId: string = ''
  moviesArr: Array<ImoviesArr> = moviesArr
  constructor(private _uuid: UuidService,
    private _snackBar: SnackBarService
  ) { }

  ngOnInit(): void {
  }

  onAddMovie() {
    let newMovie: ImoviesArr = {
      movieName: this.nameRef.nativeElement.value,
      imgUrl: this.urlRef.nativeElement.value,
      genre: this.genreRef.nativeElement.value,
      language: this.languageRef.nativeElement.value,
      rating: +this.ratingRef.nativeElement.value,
      releaseDate: this.releaseDateRef.nativeElement.value,
      description: this.descriptionRef.nativeElement.value,
      id: this._uuid.getUUid()
    }

    moviesArr.unshift(newMovie)

    this._snackBar.successSnackBar(`New Movie added successfully !!!`)

    this.nameRef.nativeElement.value = ''
    this.urlRef.nativeElement.value = ''
    this.genreRef.nativeElement.value = ''
    this.languageRef.nativeElement.value = ''
    this.ratingRef.nativeElement.value = ''
    this.releaseDateRef.nativeElement.value = ''
    this.descriptionRef.nativeElement.value = ''
  }

  onEdit(movie: ImoviesArr) {
    this.nameRef.nativeElement.value = movie.movieName
    this.urlRef.nativeElement.value = movie.imgUrl
    this.genreRef.nativeElement.value = movie.genre
    this.languageRef.nativeElement.value = movie.language
    this.ratingRef.nativeElement.value = movie.rating.toString()
    this.releaseDateRef.nativeElement.value = movie.releaseDate
    this.descriptionRef.nativeElement.value = movie.description

    this.isInEditMode = true
    this.updateId = movie.id
  }

  onUpdate() {
    let updateObj: ImoviesArr = {
      movieName: this.nameRef.nativeElement.value,
      imgUrl: this.urlRef.nativeElement.value,
      genre: this.genreRef.nativeElement.value,
      language: this.languageRef.nativeElement.value,
      rating: +this.ratingRef.nativeElement.value,
      releaseDate: this.releaseDateRef.nativeElement.value,
      description: this.descriptionRef.nativeElement.value,
      id: this.updateId
    }

    let updateIndex = moviesArr.findIndex(m => m.id === this.updateId)
    moviesArr[updateIndex] = updateObj
    this._snackBar.successSnackBar(`Movie with id ${this.updateId} is Updated successfully!!!`)

    this.nameRef.nativeElement.value = ''
    this.urlRef.nativeElement.value = ''
    this.genreRef.nativeElement.value = ''
    this.languageRef.nativeElement.value = ''
    this.ratingRef.nativeElement.value = ''
    this.releaseDateRef.nativeElement.value = ''
    this.descriptionRef.nativeElement.value = ''

    this.isInEditMode = false

  }

  onRemove(removeId: string) {
    let getConf = confirm(`Are you sure, You want to Remove with id ${removeId}`)
    
    if(getConf){
      let getIndex = moviesArr.findIndex(m => m.id === removeId)
      moviesArr.splice(getIndex, 1)
    }
  } 

}
