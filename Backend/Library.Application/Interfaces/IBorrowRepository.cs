using Library.Domain.Entities;
using System.Collections.Generic;

namespace Library.Application.Interfaces
{
    public interface IBorrowRepository
    {
        BorrowRecord? GetActiveRecord(int bookId, int memberId);
        BorrowRecord? GetRecordById(int id);
        IReadOnlyList<BorrowRecord> GetAllRecords();
        IReadOnlyList<BorrowRecord> GetRecordsForMember(int memberId);
        BorrowRecord Add(BorrowRecord borrowRecord);
        BorrowRecord Update(BorrowRecord borrowRecord);
    }
}
