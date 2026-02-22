import { Component, signal } from '@angular/core';
import { BlogComponent } from "./components/blog/blog.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ BlogComponent,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('miblog-app');
}
