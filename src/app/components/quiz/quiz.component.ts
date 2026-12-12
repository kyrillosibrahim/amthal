import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StorageService } from '../../services/storage.service';
import { QuizService } from '../../services/quiz.service';
import { Chapter, Player, Question } from '../../models/quiz.model';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent implements OnInit {
  player: Player | null = null;
  chapter: Chapter | null = null;
  answers: { [questionId: number]: number } = {};
  submitted: boolean = false;
  errorMessage: string = '';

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

    if (!this.chapter || !this.chapter.isActive) {
      this.router.navigate(['/home']);
      return;
    }

    if (this.quizService.hasPlayerCompletedChapter(this.player.name, chapterId)) {
      this.router.navigate(['/results', chapterId]);
      return;
    }
  }

  selectAnswer(questionId: number, answerIndex: number): void {
    if (this.submitted) return;
    this.answers[questionId] = answerIndex;
  }

  isSelected(questionId: number, answerIndex: number): boolean {
    return this.answers[questionId] === answerIndex;
  }

  allAnswered(): boolean {
    if (!this.chapter) return false;
    return this.chapter.questions.every(q => this.answers[q.id] !== undefined);
  }

  getAnsweredCount(): number {
    return Object.keys(this.answers).length;
  }

  submitQuiz(): void {
    if (!this.chapter || !this.player) return;

    if (!this.allAnswered()) {
      this.errorMessage = 'من فضلك أجب على جميع الأسئلة أولاً';
      return;
    }

    this.submitted = true;
    const result = this.quizService.submitQuiz(
      this.player.name,
      this.chapter.id,
      this.answers
    );

    this.router.navigate(['/results', this.chapter.id]);
  }

  goBack(): void {
    this.router.navigate(['/home']);
  }

  getOptionLabel(index: number): string {
    const labels = ['أ', 'ب', 'ج', 'د'];
    return labels[index] || '';
  }
}
