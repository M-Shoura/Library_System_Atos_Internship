using Library.Application.DTOs;
using Library.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Library.Application.Interfaces
{
    public interface IBorrowServices
    {
        public BorrowRecord? GetActiveRecord(int bookId, int memberId);
        public BorrowRecord? GetRecordById(int id);
        public IReadOnlyList<BorrowRecordDetailDTO> GetAllRecords(int pageNumber, int pageSize, string? searchTerm);
        public IReadOnlyList<BorrowRecordDetailDTO> GetRecordsForMember(int memberId);
        public BorrowRecord Borrow(BorrowRecord borrowRecord);
        public BorrowRecord Return(BorrowRecord borrowRecord);
    }
}
