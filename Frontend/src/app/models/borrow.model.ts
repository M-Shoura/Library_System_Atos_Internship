// In: app/models/borrow.model.ts

// This is the DTO you send when borrowing a book
export interface BorrowRecordDTO {
  bookId: number;
}

// This is the detailed record for the Admin's & User's view
export interface BorrowRecordDetail {
  id: number;
  
  // --- THIS IS THE FIX ---
  bookId: number; // This was missing
  // --- END OF FIX ---
  
  bookTitle: string;
  memberName: string;
  borrowDate: string;
  dueDate: string;
  returnDate: string | null;
}
