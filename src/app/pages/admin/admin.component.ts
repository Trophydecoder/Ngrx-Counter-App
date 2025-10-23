import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { AppState } from '../../store/store';
import { Store, select } from '@ngrx/store';

@Component({
  selector: 'app-admin',
  standalone: false,
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {

count:Observable<number>
constructor(private store : Store<AppState> ){
  this.count = this.store.pipe(select('count'))
}


}
