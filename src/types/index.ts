export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export interface Booking {
  id: string;
  userId: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  type: string;
  notes?: string;
}

export interface Gallery {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  photos: Photo[];
}

export interface Photo {
  id: string;
  url: string;
  title: string;
  description?: string;
  galleryId?: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  status: 'new' | 'read' | 'replied';
}