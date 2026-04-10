import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TitleServiceService {


 private menuSubject = new BehaviorSubject<string>('Dashboard');
  menu$ = this.menuSubject.asObservable();

  setMenu(value: string) {
    this.menuSubject.next(value);
  }}
