import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
@Input()
listColor:string[]=[]
  
  @Output()
  chosed: EventEmitter<string[]> = new EventEmitter<string[]>()

  chooses: string[] = ["white", "white", "white", "white"];
  ind: number = 0

  chooseColor(c: string) {
    

    if (this.ind < this.chooses.length) {
      this.chooses[this.ind] = c
      console.log(this.chooses);
      this.ind++
      this.chosed.emit([...this.chooses])
      return
    }
    this.chooses = ["white", "white", "white", "white"];
    this.ind = 0;
    this.chooses[this.ind] = c
    this.chosed.emit([...this.chooses])
    this.ind++
  }
  ClickColor(c:string):boolean{
    if(this.chooses[this.chooses.length-1]!="white")
      return false
  return this.chooses.indexOf(c)!=-1;
  }
}
