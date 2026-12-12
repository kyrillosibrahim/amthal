import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from '../../services/storage.service';
import { Chapter, Question, PlayerResult } from '../../models/quiz.model';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  isLoggedIn: boolean = false;
  password: string = '';
  errorMessage: string = '';

  chapters: Chapter[] = [];
  selectedChapter: Chapter | null = null;
  allResults: PlayerResult[] = [];

  // For adding questions
  showQuestionForm: boolean = false;
  newQuestion: {
    text: string;
    options: string[];
    correctAnswer: number;
  } = {
    text: '',
    options: ['', '', '', ''],
    correctAnswer: 0
  };

  activeTab: 'chapters' | 'results' = 'chapters';

  constructor(
    private storageService: StorageService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadChapters();
    this.loadResults();
  }

  login(): void {
    if (this.storageService.validateAdminPassword(this.password)) {
      this.isLoggedIn = true;
      this.errorMessage = '';
    } else {
      this.errorMessage = 'كلمة المرور غير صحيحة';
    }
  }

  logout(): void {
    this.isLoggedIn = false;
    this.password = '';
  }

  loadChapters(): void {
    this.chapters = this.storageService.getChapters();
  }

  loadResults(): void {
    this.allResults = this.storageService.getResults();
  }

  selectChapter(chapter: Chapter): void {
    this.selectedChapter = { ...chapter };
    this.showQuestionForm = false;
  }

  toggleChapterActive(chapter: Chapter): void {
    chapter.isActive = !chapter.isActive;
    this.storageService.updateChapter(chapter);
    this.loadChapters();
  }

  openQuestionForm(): void {
    this.showQuestionForm = true;
    this.resetQuestionForm();
  }

  resetQuestionForm(): void {
    this.newQuestion = {
      text: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    };
  }

  closeQuestionForm(): void {
    this.showQuestionForm = false;
    this.resetQuestionForm();
  }

  addQuestion(): void {
    if (!this.selectedChapter) return;

    if (!this.newQuestion.text.trim()) {
      this.errorMessage = 'من فضلك اكتب نص السؤال';
      return;
    }

    const emptyOption = this.newQuestion.options.some(o => !o.trim());
    if (emptyOption) {
      this.errorMessage = 'من فضلك اكتب جميع الخيارات';
      return;
    }

    const question: Question = {
      id: Date.now(),
      text: this.newQuestion.text.trim(),
      options: this.newQuestion.options.map(o => o.trim()),
      correctAnswer: this.newQuestion.correctAnswer
    };

    this.selectedChapter.questions.push(question);
    this.storageService.updateChapter(this.selectedChapter);
    this.loadChapters();

    this.closeQuestionForm();
    this.errorMessage = '';
  }

  deleteQuestion(questionId: number): void {
    if (!this.selectedChapter) return;

    const confirmDelete = confirm('هل أنت متأكد من حذف هذا السؤال؟');
    if (!confirmDelete) return;

    this.selectedChapter.questions = this.selectedChapter.questions.filter(
      q => q.id !== questionId
    );
    this.storageService.updateChapter(this.selectedChapter);
    this.loadChapters();
  }

  getOptionLabel(index: number): string {
    const labels = ['أ', 'ب', 'ج', 'د'];
    return labels[index] || '';
  }

  getChapterName(chapterId: number): string {
    const chapter = this.chapters.find(c => c.id === chapterId);
    return chapter ? chapter.name : '';
  }

  goBack(): void {
    this.router.navigate(['/login']);
  }
}
