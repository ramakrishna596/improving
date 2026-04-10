import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  tasks:any[]=[];
  progresscount=5;
  pendingCount=7;
  getProgress(){
     this.tasks = [
    { id: 1, name: 'Task A', status: 'In Progress' },
    { id: 2, name: 'Task B', status: 'In Progress' },
    { id: 3, name: 'Task C', status: 'In Progress' }
  ];


  }
   getPending(){
     this.tasks = [
    { id: 1, name: 'Task A', status: 'Pending' },
    { id: 2, name: 'Task B', status: 'Pending' },
    { id: 3, name: 'Task C', status: 'Pending' }
  ];


  }
  getCompleted(){
     this.tasks = [
    { id: 1, name: 'Task A', status: 'Completed' },
    { id: 2, name: 'Task B', status: 'Completed' },
    { id: 3, name: 'Task C', status: 'Completed' }
  ];


  }
  ngOnInit(){
    this.getProgress();

  }

}
