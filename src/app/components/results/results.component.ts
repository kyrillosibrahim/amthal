import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StorageService } from '../../services/storage.service';
import { QuizService } from '../../services/quiz.service';
import { Chapter, Player, PlayerResult } from '../../models/quiz.model';

@Component({
  selector: 'app-results',
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.css']
})
export class ResultsComponent implements OnInit {
  player: Player | null = null;
  chapter: Chapter | null = null;
  leaderboard: PlayerResult[] = [];
  playerResult: PlayerResult | null = null;
  playerRank: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private storageService: StorageService,
    private quizService: QuizService
  ) { }

  ngOnInit(): void {
    this.player = this.storageService.getPlayer();
    if (!this.player) {
      this.router.navigate(['/login']);
      return;
    }

    const chapterId = Number(this.route.snapshot.paramMap.get('id'));
    this.chapter = this.quizService.getChapter(chapterId) || null;

    if (!this.chapter) {
      this.router.navigate(['/home']);
      return;
    }

    this.loadLeaderboard(chapterId);
  }

  loadLeaderboard(chapterId: number): void {
    this.leaderboard = this.quizService.getLeaderboard(chapterId);

    if (this.player) {
      this.playerResult = this.leaderboard.find(r => r.playerName === this.player!.name) || null;
      this.playerRank = this.quizService.getPlayerRank(this.player.name, chapterId);
    }
  }

  getScorePercentage(): number {
    if (!this.playerResult) return 0;
    return Math.round((this.playerResult.score / this.playerResult.totalQuestions) * 100);
  }

  getScoreMessage(): string {
    const percentage = this.getScorePercentage();
    if (percentage === 100) return 'ممتاز! درجة كاملة';
    if (percentage >= 80) return 'أحسنت! أداء رائع';
    if (percentage >= 60) return 'جيد جداً! استمر';
    if (percentage >= 40) return 'جيد! حاول أكثر';
    return 'حاول مرة أخرى';
  }

  getRankSuffix(rank: number): string {
    if (rank === 1) return 'الأول';
    if (rank === 2) return 'الثاني';
    if (rank === 3) return 'الثالث';
    return rank.toString();
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }

  isCurrentPlayer(result: PlayerResult): boolean {
    return this.player?.name === result.playerName;
  }
}
