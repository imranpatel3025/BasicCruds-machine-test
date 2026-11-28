import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { products } from 'src/app/const/product.data';
import { Iproducts } from 'src/app/model/product.model';
import { SnackBarService } from 'src/app/service/snack-bar.service';
import { UuidService } from 'src/app/service/uuid.service';

@Component({
  selector: 'app-product-crud',
  templateUrl: './product-crud.component.html',
  styleUrls: ['./product-crud.component.scss']
})

export class ProductCrudComponent implements OnInit {

  @ViewChild('productNameRef') productNameRef!: ElementRef<HTMLInputElement>
  @ViewChild('productUrlRef') productUrlRef!: ElementRef<HTMLInputElement>
  @ViewChild('productRatingRef') productRatingRef!: ElementRef<HTMLInputElement>
  @ViewChild('productStatusRef') productStatusRef!: ElementRef<HTMLInputElement>
  @ViewChild('productDecRef') productDecRef!: ElementRef<HTMLInputElement>

  isInEditMode: boolean = false
  productArr: Array<Iproducts> = products
  constructor(private _uuid: UuidService,
    private _snackBar: SnackBarService
  ) { }

  ngOnInit(): void {
  }

  onAddProduct() {
    let newObj: Iproducts = {
      productName: this.productNameRef.nativeElement.value,
      imgUrl: this.productUrlRef.nativeElement.value,
      rating: +this.productRatingRef.nativeElement.value,
      isAvailable: this.productStatusRef.nativeElement.value == 'yes',
      description: this.productDecRef.nativeElement.value,
      id: this._uuid.getUUid()
    }

    this.productArr.unshift(newObj)
    this._snackBar.successSnackBar(`New Product is Added successfully !!!`)
    this.productNameRef.nativeElement.value = ''
    this.productUrlRef.nativeElement.value = ''
    this.productRatingRef.nativeElement.value = ''
    this.productStatusRef.nativeElement.value = ''
    this.productDecRef.nativeElement.value = ''
  }

  updateId: string = ''

  onEdit(product: Iproducts) {
    this.productNameRef.nativeElement.value = product.productName
    this.productUrlRef.nativeElement.value = product.imgUrl
    this.productStatusRef.nativeElement.value = product.isAvailable ? 'yes' : 'no'
    this.productDecRef.nativeElement.value = product.productName
    this.productRatingRef.nativeElement.value = product.rating.toString()

    this.updateId = product.id
    this.isInEditMode = true
  }

  onUpdate(){
    let updateObj: Iproducts = {
      productName: this.productNameRef.nativeElement.value,
      imgUrl: this.productUrlRef.nativeElement.value,
      rating: +this.productRatingRef.nativeElement.value,
      isAvailable: this.productStatusRef.nativeElement.value == 'yes',
      description: this.productDecRef.nativeElement.value,
      id: this.updateId
    }

    let getindex = this.productArr.findIndex(p => p.id === this.updateId)
    this.productArr[getindex] = updateObj

    this.isInEditMode = false

     this.productNameRef.nativeElement.value = ''
    this.productUrlRef.nativeElement.value = ''
    this.productRatingRef.nativeElement.value = ''
    this.productStatusRef.nativeElement.value = ''
    this.productDecRef.nativeElement.value = ''

  }

  onRemove(removeId: string) {
    let getConfirm = confirm(`Are you sure, you want to remove..`)
    if (getConfirm) {
      let getindex = this.productArr.findIndex(p => p.id === removeId)
      this.productArr.splice(getindex, 1)
      this._snackBar.successSnackBar(`Product is Removed successfully !!!`)

    }
  }

}
