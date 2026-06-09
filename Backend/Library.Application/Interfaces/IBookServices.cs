using Library.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Library.Application.Interfaces
{
    public interface IBookServices
    {
        public Book? GetBook(int id);
        public IEnumerable<Book> GetAllBooks(int pageNumber, int pageSize, string? title);
        public Book AddBook(Book book);
        public Book UpdateBook(Book book);
        public void DeleteBook(Book book);
    }
}