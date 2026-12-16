import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-lowercase',
  templateUrl: './lowercase.component.html',
  styleUrls: ['./lowercase.component.scss']
})
export class LowercaseComponent implements OnInit {


  username: string = '';
  constructor() { }

  ngOnInit(): void {
  }


  onModelChange(value: string) {
    this.username = value.toLowerCase();
  }

}
