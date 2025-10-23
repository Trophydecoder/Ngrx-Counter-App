import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { AppState } from '../../store/store';
import { Store, select } from '@ngrx/store';


@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {

  count:Observable<number>
  constructor(private store : Store<AppState> ){
    this.count = this.store.pipe(select('count'))
  }
  
}
