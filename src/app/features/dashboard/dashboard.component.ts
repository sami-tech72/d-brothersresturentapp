import { AfterViewInit, Component } from '@angular/core'; 
declare const loadNow: any;
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    // run global initializers *after* the view has rendered
    if (typeof loadNow === 'function') {
      try {
        loadNow();
      } catch (err) {
        console.warn('Theme script failed:', err);
      }
    }
  }
}
