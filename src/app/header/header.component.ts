import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { TitleServiceService } from '../title-service.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  roles: string[];
  languages: string[];
  selectedMenu: string = '';

constructor(private title:TitleServiceService){}
  ngOnInit() {
    this.getRoles();
    this.getLanguages();
     this.title.menu$.subscribe(value => {
      this.selectedMenu = value;
    });
  }
  getRoles() {
    this.roles = ['admin', 'user', 'operator']
  }
  getLanguages() {
    this.languages = ['English', 'Spain'];
  }
}
