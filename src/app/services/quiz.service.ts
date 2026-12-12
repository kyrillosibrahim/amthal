import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { Chapter, Question, PlayerResult } from '../models/quiz.model';

@Injectable({
  providedIn: 'root'
})
export class QuizService {

  constructor(private storageService: StorageService) { }

  getAvailableChapters(): Chapter[] {
    return this.storageService.getActiveChapters();
  }

  getChapter(id: number): Chapter | undefined {
    return this.storageService.getChapter(id);
  }

  calculateScore(chapter: Chapter, answers: { [questionId: number]: number }): number {
    let score = 0;
    chapter.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        score++;
      }
    });
    return score;
  }

  submitQuiz(playerName: string, chapterId: number, answers: { [questionId: number]: number }): PlayerResult {
    const chapter = this.getChapter(chapterId);
    if (!chapter) {
      throw new Error('Chapter not found');
    }

    const score = this.calculateScore(chapter, answers);
    const result: PlayerResult = {
      id: Date.now().toString(),
      playerName,
      chapterId,
      score,
      totalQuestions: chapter.questions.length,
      timestamp: Date.now()
    };

    this.storageService.addResult(result);
    return result;
  }

  getLeaderboard(chapterId: number): PlayerResult[] {
    return this.storageService.getLeaderboard(chapterId);
  }

  hasPlayerCompletedChapter(playerName: string, chapterId: number): boolean {
    return this.storageService.hasCompletedChapter(playerName, chapterId);
  }

  getPlayerRank(playerName: string, chapterId: number): number {
    const leaderboard = this.getLeaderboard(chapterId);
    const index = leaderboard.findIndex(r => r.playerName === playerName);
    return index + 1;
  }
}
