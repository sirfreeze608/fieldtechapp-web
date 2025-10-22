export enum CaseStatus {
  OPEN = 'Open',
  IN_PROGRESS = 'In Progress',
  RESOLVED = 'Resolved',
  CLOSED = 'Closed',
}

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface LogEntry {
  id: string;
  userId: string;
  timestamp: string;
  text: string;
}

export interface Case {
  id: string;
  title: string;
  customer: string;
  location: string;
  status: CaseStatus;
  description: string;
  assignedTo: string[];
  log: LogEntry[];
}

// Types for Chat Functionality
export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  name?: string; // For group chats
  participants: string[];
  isGroup: boolean;
}

// Types for Knowledge Base
export interface KnowledgeArticle {
  id: string;
  title: string;
  content: string;
  authorId: string;
  lastModified: string;
  tags: string[];
}

// Types for Task Management
export enum TaskStatus {
  PENDING = 'Pending',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assigneeId: string | null;
  dueDate: string | null;
}
