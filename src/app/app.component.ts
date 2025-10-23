import { Component } from '@angular/core';
import { AppState } from './store/store';
import { Observable } from 'rxjs';
import { Store, select } from '@ngrx/store';
import { decrement, increment } from './store/counter.action';

@Component({
  selector: 'app-root',
  
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'NgRxAngular';


  
  Counter$:Observable<number>
  constructor(private store : Store<AppState> ){
    this.Counter$ = this.store.pipe(select('count'))
  }

  increment() {
  this.store.dispatch(increment())
  }
  

  decrement() {
    this.store.dispatch(decrement())
  }

}
