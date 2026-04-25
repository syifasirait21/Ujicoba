export interface GroupInfo {
  groupName: string;
  leader: string;
  member1: string;
  member2: string;
  member3: string;
  member4: string;
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface SyntaxStep {
  id: string;
  title: string;
  content: string;
  type: 'text' | 'video' | 'phet' | 'table';
  videoUrl?: string;
  phetUrl?: string;
  tableData?: {
    headers: string[];
    rows: number;
  };
}

export interface LKPDData {
  title: string;
  subject: string;
  topic: string;
  learningModel: string;
  steps: SyntaxStep[];
  quiz: Question[];
  reflectionQuestions: string[];
}
