import { Component } from '@angular/core';
import { Header } from '../header/header';
import { isFormRecord } from '@angular/forms';
import { Vectory } from '../vectory/vectory';

@Component({
  selector: 'app-game-board',
  imports: [Header, Vectory],
  templateUrl: './game-board.html',
  styleUrl: './game-board.scss',
})
export class GameBoard {
  colorList: string[] = ["aqua", "red", "blue", "yellow", "chartreuse", "deeppink"]
  winArr: string[] = []
  step: number = 0;
  ind: number = 0;
  bool: number = 0;
  pgia: number = 0;
  bourdGame: string[][] = [["white", "white", "white", "white"]]
  results: { bool: number, pgia: number }[] = [];

  ngOnInit() {
    this.randColor()
  }
  randColor() {
    while (this.winArr.length < 4) {
      let ind = Math.floor(Math.random() * 6)
      if (this.winArr.indexOf(this.colorList[ind]) == -1)
        this.winArr.push(this.colorList[ind])
    }
    console.log(this.winArr);

  }

  setColor(colorArr: string[]) {

    this.bool = 0
    this.pgia = 0

    // this.lastColor = colorArr[this.ind]
    if (colorArr[colorArr.length - 1] != "white") {
      this.bourdGame[this.step] = colorArr
      this.step++;
      this.ind = 0

      for (let i = 0; i < colorArr.length; i++) {
        if (colorArr[i] === this.winArr[i]) {
          this.bool++;
        }
        else
          for (let z = 0; z < this.winArr.length; z++) {
            if (colorArr[i] === this.winArr[z]) {
              this.pgia++;
            }
          }
      }
      console.log("bool", this.bool);
      console.log("pgia", this.pgia);
      this.results.push({
        bool: this.bool,
        pgia: this.pgia
      });

    }
    else {
      this.bourdGame[this.step] = colorArr
      this.ind++;
    }

    if (this.bool == 4)
      alert("you win!!!")
  }
}
