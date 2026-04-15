import { Component, HostListener } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [RouterLink,RouterOutlet],
  templateUrl: './user-layout.component.html',
  styleUrl: './user-layout.component.css'
})
export class UserLayoutComponent {

  constructor(private router:Router) {}

  @HostListener('window:keydown',['$event'])
  handleShortcut(event:KeyboardEvent) {
    console.log(event); 
    if(event.metaKey && event.key.toLowerCase() === 'b') {
      console.log("ShortKey Triggered");
      this.router.navigate(['/admin/login'])

  }
}
  

}
