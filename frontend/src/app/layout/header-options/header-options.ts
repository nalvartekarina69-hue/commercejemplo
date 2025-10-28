import { Component } from '@angular/core';
import { MatIconModule} from '@angular/material/icon';
import { MatButtonModule} from '@angular/material/button';
import { RouterLink } from "@angular/router";
@Component({
  selector: 'app-header-options',
  imports: [MatIconModule, MatButtonModule, RouterLink],
  template: `
    <div class="flex items-center gap-2">
      <button matIconButton routerLink="/deseos">
        <mat-icon>favorite</mat-icon>
      </button>
      <button matIconButton>
        <mat-icon>shopping_cart</mat-icon>
      </button>
      <button matButtonn="outlined">
        Iniciar sesión
      </button>
      <button matButton="filled">
        Registrarse
      </button>
    </div>
  `,
  styles: ``,
})
export class HeaderOptions {

}
