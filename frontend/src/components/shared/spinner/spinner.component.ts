
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-spinner',
  template: `
    <div class="flex justify-center items-center p-4">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-t-2 border-[#ED145B]"></div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpinnerComponent {}