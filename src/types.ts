export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  type: 'strategy' | 'quantitative';
  text: string;
  options: Option[];
  correctOptionId: string;
  rationale: string;
}

export interface AnnexData {
  title: string;
  headers: string[];
  rows: (string | number)[][];
}

export interface CaseStudy {
  title: string;
  context: string;
  ecosystem: string;
  architecture: string;
  tippingPoint: string;
  annexes: AnnexData[];
}

export interface Block {
  id: string;
  title: string;
  caseStudy: CaseStudy;
  questions: Question[];
}
