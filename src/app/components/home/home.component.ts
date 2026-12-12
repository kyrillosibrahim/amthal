import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from '../../services/storage.service';
import { QuizService } from '../../services/quiz.service';
import { Chapter, Player } from '../../models/quiz.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  player: Player | null = null;
  chapters: Chapter[] = [];

  constructor(
    private storageService: StorageService,
    private quizService: QuizService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.player = this.storageService.getPlayer();
    if (!this.player) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadChapters();
  }

  loadChapters(): void {
    this.chapters = this.quizService.getAvailableChapters();
  }

  isChapterCompleted(chapterId: number): boolean {
    if (!this.player) return false;
    return this.quizService.hasPlayerCompletedChapter(this.player.name, chapterId);
  }

  getChapterStatus(chapter: Chapter): string {
    if (this.isChapterCompleted(chapter.id)) {
      return 'completed';
    }
    return 'available';
  }

  startQuiz(chapterId: number): void {
    this.router.navigate(['/quiz', chapterId]);
  }

  viewResults(chapterId: number): void {
    this.router.navigate(['/results', chapterId]);
  }

  logout(): void {
    this.storageService.clearPlayer();
    this.router.navigate(['/login']);
  }
}
