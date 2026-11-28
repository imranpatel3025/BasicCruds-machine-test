import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {

  constructor(private _SnackBar: MatSnackBar) { }

  successSnackBar(msg: string){
    return this._SnackBar.open(msg, 'Close', {
      verticalPosition: 'top',
      horizontalPosition : 'left',
      duration : 2000
    })
  }
}
