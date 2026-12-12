import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  playerName: string = '';
  errorMessage: string = '';

  constructor(
    private storageService: StorageService,
    private router: Router
  ) {
    const player = this.storageService.getPlayer();
    if (player) {
      this.router.navigate(['/home']);
    }
  }

  onSubmit(): void {
    if (!this.playerName.trim()) {
      this.errorMessage = 'من فضلك اكتب اسمك';
      return;
    }

    if (this.playerName.trim().length < 2) {
      this.errorMessage = 'الاسم يجب أن يكون حرفين على الأقل';
      return;
    }

    this.storageService.setPlayer({
      name: this.playerName.trim(),
      completedChapters: []
    });

    this.router.navigate(['/home']);
  }
}
