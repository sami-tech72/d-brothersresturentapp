import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./header/header.component";
import { Subscription } from 'rxjs';
declare const loadNow: any;
@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet,HeaderComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent implements AfterViewInit, OnDestroy {
  private routerSub?: Subscription;

  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    // Run scripts on first load
    this.safeInit();

    // Run scripts again after every lazy route load
    this.routerSub = this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        setTimeout(() => this.safeInit(), 100);
      }
    });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  private safeInit(): void {
    if (typeof loadNow === 'function') {
      try {
        loadNow();
      } catch (err) {
        console.warn('Theme script failed:', err);
      }
    }
  }
}