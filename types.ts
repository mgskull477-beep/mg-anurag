
export interface Lecture {
  id: string;
  title: string;
  thumbnailUrl: string;
  duration: string;
  date: string;
  videoUrl: string;
}

export interface Unit {
  id: string;
  title: string;
  videoCount: number;
  noteCount: number;
  dppCount: number;
  lectures: Lecture[];
  notes: any[]; // Assuming notes can be of any structure for now
}

export interface Course {
  id: string;
  title: string;
  thumbnailUrl: string;
  isFavorite: boolean;
  isFree: boolean;
  units: Unit[];
}