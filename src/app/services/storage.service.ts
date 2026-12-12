import { Injectable } from '@angular/core';
import { Chapter, Player, PlayerResult } from '../models/quiz.model';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly CHAPTERS_KEY = 'amthal_chapters';
  private readonly PLAYER_KEY = 'amthal_player';
  private readonly RESULTS_KEY = 'amthal_results';
  private readonly ADMIN_PASSWORD = 'admin123';

  constructor() {
    this.initializeChapters();
  }

  private initializeChapters(): void {
    if (!localStorage.getItem(this.CHAPTERS_KEY)) {
      const defaultChapters: Chapter[] = [];
      for (let i = 1; i <= 8; i++) {
        defaultChapters.push({
          id: i,
          name: `الإصحاح ${this.getArabicNumber(i)}`,
          day: `اليوم ${this.getArabicNumber(i)}`,
          isActive: false,
          questions: []
        });
      }
      localStorage.setItem(this.CHAPTERS_KEY, JSON.stringify(defaultChapters));
    }
  }

  private getArabicNumber(num: number): string {
    const arabicNumbers = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن'];
    return arabicNumbers[num - 1] || num.toString();
  }

  // Player methods
  getPlayer(): Player | null {
    const player = localStorage.getItem(this.PLAYER_KEY);
    return player ? JSON.parse(player) : null;
  }

  setPlayer(player: Player): void {
    localStorage.setItem(this.PLAYER_KEY, JSON.stringify(player));
  }

  clearPlayer(): void {
    localStorage.removeItem(this.PLAYER_KEY);
  }

  // Chapters methods
  getChapters(): Chapter[] {
    const chapters = localStorage.getItem(this.CHAPTERS_KEY);
    return chapters ? JSON.parse(chapters) : [];
  }

  getActiveChapters(): Chapter[] {
    return this.getChapters().filter(c => c.isActive && c.questions.length > 0);
  }

  getChapter(id: number): Chapter | undefined {
    return this.getChapters().find(c => c.id === id);
  }

  updateChapter(chapter: Chapter): void {
    const chapters = this.getChapters();
    const index = chapters.findIndex(c => c.id === chapter.id);
    if (index !== -1) {
      chapters[index] = chapter;
      localStorage.setItem(this.CHAPTERS_KEY, JSON.stringify(chapters));
    }
  }

  // Results methods
  getResults(): PlayerResult[] {
    const results = localStorage.getItem(this.RESULTS_KEY);
    return results ? JSON.parse(results) : [];
  }

  addResult(result: PlayerResult): void {
    const results = this.getResults();
    results.push(result);
    localStorage.setItem(this.RESULTS_KEY, JSON.stringify(results));
  }

  getPlayerResults(playerName: string): PlayerResult[] {
    return this.getResults().filter(r => r.playerName === playerName);
  }

  hasCompletedChapter(playerName: string, chapterId: number): boolean {
    return this.getResults().some(r => r.playerName === playerName && r.chapterId === chapterId);
  }

  getLeaderboard(chapterId: number): PlayerResult[] {
    const results = this.getResults().filter(r => r.chapterId === chapterId);
    const bestResults: { [key: string]: PlayerResult } = {};

    results.forEach(r => {
      if (!bestResults[r.playerName] || bestResults[r.playerName].score < r.score) {
        bestResults[r.playerName] = r;
      }
    });

    return Object.values(bestResults).sort((a, b) => b.score - a.score);
  }

  // Admin methods
  validateAdminPassword(password: string): boolean {
    return password === this.ADMIN_PASSWORD;
  }
}
