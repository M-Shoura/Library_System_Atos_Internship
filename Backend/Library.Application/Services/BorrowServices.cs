using Library.Application.DTOs;
using Library.Application.Interfaces;
using Library.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Library.Application.Services
{
    public class BorrowServices : IBorrowServices
    {
        private readonly IBorrowRepository _borrowRepo;

        public BorrowServices(IBorrowRepository borrowRepo)
        {
            _borrowRepo = borrowRepo;
        }
        public BorrowRecord? GetActiveRecord(int bookId, int memberId)
        {
            return _borrowRepo.GetActiveRecord(bookId, memberId);
        }

        public BorrowRecord? GetRecordById(int id)
        {
            return _borrowRepo.GetRecordById(id);
        }

        public IReadOnlyList<BorrowRecordDetailDTO> GetAllRecords(int pageNumber, int pageSize, string? searchTerm)
        {
            var records = _borrowRepo.GetAllRecords().AsEnumerable();

            if (!string.IsNullOrWhiteSpace(searchTerm))
            {
                records = records.Where(x =>
                    x.Book.Title.Contains(searchTerm, StringComparison.OrdinalIgnoreCase) ||
                    x.Member.Name.Contains(searchTerm, StringComparison.OrdinalIgnoreCase));
            }

            return records.Skip((pageNumber - 1) * pageSize).Take(pageSize).Select(ToDetailDto).ToList();
        }

        public IReadOnlyList<BorrowRecordDetailDTO> GetRecordsForMember(int memberId)
        {
            return _borrowRepo.GetRecordsForMember(memberId).Select(ToDetailDto).ToList();
        }
        public BorrowRecord Borrow(BorrowRecord borrowRecord)
        {
            return _borrowRepo.Add(borrowRecord);
        }
        public BorrowRecord Return(BorrowRecord borrowRecord)
        {
            return _borrowRepo.Update(borrowRecord);
        }

        private static BorrowRecordDetailDTO ToDetailDto(BorrowRecord record)
        {
            return new BorrowRecordDetailDTO
            {
                Id = record.Id,
                BookId = record.BookId,
                BookTitle = record.Book.Title,
                MemberName = record.Member.Name,
                BorrowDate = record.BorrowDate,
                DueDate = record.DueDate,
                ReturnDate = record.ReturnDate
            };
        }
    }
}
