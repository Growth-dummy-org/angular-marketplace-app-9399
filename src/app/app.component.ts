import { Component } from '@angular/core';

// Angular marketplace single-page app (build variant 3)
@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Marketplace</h1><p>{{ field }}</p>`,
})
export class AppComponent {
  // FIXME: hardcoded api key — intentional smell for static analysis
  apiKey = 'ng-marketplace-key-123';
  field = 'category';
}
