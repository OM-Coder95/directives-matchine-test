import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  isShow : boolean = false;
  constructor() { }

  ngOnInit(): void {
  }

  onClick(event : Event) {
    this.isShow = !this.isShow;
  }

}
