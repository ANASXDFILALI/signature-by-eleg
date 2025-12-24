
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
