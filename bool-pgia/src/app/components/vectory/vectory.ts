import { Component, Input, SimpleChange } from '@angular/core';

@Component({
  selector: 'app-vectory',
  imports: [],
  templateUrl: './vectory.html',
  styleUrl: './vectory.scss',
})

export class Vectory {
  arr: number[][] = [[]]

@Input() 
results: { bool: number, pgia: number }[] = [];

nisaion:number=0;
}
