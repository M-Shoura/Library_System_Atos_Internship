using Library.Application.Interfaces;
using Library.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Library.Application.Services
{
    public class BookServices : IBookServices
    {
        private readonly IGenericRepository<Book> _bookRepo;

        public BookServices(IGenericRepository<Book> bookRepo)
        {
            _bookRepo = bookRepo;
        }

        public Book? GetBook(int id)
        {
            return _bookRepo.GetById(id);
        }
        public IEnumerable<Book> GetAllBooks(int pageNumber, int pageSize, string? title) 
        {
            var result = _bookRepo.GetAll();
            if(!string.IsNullOrEmpty(title))
                result = result.Where(x => x.Title.Contains(title));

            return result.Skip((pageNumber-1)*pageSize).Take(pageSize);
        }
        public Book AddBook(Book book)
        {
            return _bookRepo.Add(book);
        }
        public Book UpdateBook(Book book)
        {
            return _bookRepo.Update(book);
        }
        public void DeleteBook(Book book)
        {
            _bookRepo.Delete(book);
        }
    }
}
