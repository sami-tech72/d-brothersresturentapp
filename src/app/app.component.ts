import { Component, OnInit, Renderer2 } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent  {}
// export class AppComponent implements OnInit {
//   constructor(private renderer: Renderer2, private router: Router) {}

//   ngOnInit() {
//     this.router.events
//       .pipe(filter(event => event instanceof NavigationEnd))
//       .subscribe((event: any) => {
//         const currentUrl = event.url;

//         // Clear all body classes before applying new ones
//         this.renderer.setAttribute(document.body, 'class', '');
//         this.renderer.removeAttribute(document.body, 'style');

//         // ✅ For login / auth layout
//         if (currentUrl.includes('login') || currentUrl.includes('auth')) {
//           this.renderer.addClass(document.body, 'hold-transition');
//           this.renderer.addClass(document.body, 'theme-primary');
//           this.renderer.addClass(document.body, 'bg-img');
//           this.renderer.setStyle(
//             document.body,
//             'background-image',
//             'url(assets/images/auth-bg/bg-1.jpg)'
//           );
//         }
//         // ✅ For main layout
//         else {
//           this.renderer.addClass(document.body, 'layout-top-nav');
//           this.renderer.addClass(document.body, 'light-skin');
//           this.renderer.addClass(document.body, 'theme-primary');
//           this.renderer.addClass(document.body, 'fixed');
//         }
//       });
//   }
// }