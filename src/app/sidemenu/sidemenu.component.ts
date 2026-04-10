import { Component } from '@angular/core';
import { TitleServiceService } from '../title-service.service';

@Component({
  selector: 'app-sidemenu',
  standalone: false,
  templateUrl: './sidemenu.component.html',
  styleUrl: './sidemenu.component.scss'
})
export class SidemenuComponent {
constructor(private title:TitleServiceService){}
 setMenu(menu: string) {
    this.title.setMenu(menu);
  }
  
}
