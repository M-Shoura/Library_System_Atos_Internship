using Library.Application.Interfaces;
using Library.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;

namespace Library.Infrastructure.Data
{
    public class BorrowRepo : IBorrowRepository
    {
        private readonly LibraryDbContext _dbContext;

        public BorrowRepo(LibraryDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public BorrowRecord? GetActiveRecord(int bookId, int memberId)
        {
            return _dbContext.BorrowRecords
                .OrderByDescending(x => x.Id)
                .FirstOrDefault(x => x.BookId == bookId && x.MemberId == memberId && x.ReturnDate == null);
        }

        public BorrowRecord? GetRecordById(int id)
        {
            return _dbContext.BorrowRecords
                .FirstOrDefault(x => x.Id == id);
        }

        public IReadOnlyList<BorrowRecord> GetAllRecords()
        {
            return _dbContext.BorrowRecords
                .AsNoTracking()
                .Include(x => x.Book)
                .Include(x => x.Member)
                .OrderByDescending(x => x.BorrowDate)
                .ToList();
        }

        public IReadOnlyList<BorrowRecord> GetRecordsForMember(int memberId)
        {
            return _dbContext.BorrowRecords
                .AsNoTracking()
                .Include(x => x.Book)
                .Include(x => x.Member)
                .Where(x => x.MemberId == memberId)
                .OrderByDescending(x => x.BorrowDate)
                .ToList();
        }

        public BorrowRecord Add(BorrowRecord borrowRecord)
        {
            _dbContext.BorrowRecords.Add(borrowRecord);
            _dbContext.SaveChanges();
            return borrowRecord;
        }

        public BorrowRecord Update(BorrowRecord borrowRecord)
        {
            _dbContext.BorrowRecords.Update(borrowRecord);
            _dbContext.SaveChanges();
            return borrowRecord;
        }
    }
}
