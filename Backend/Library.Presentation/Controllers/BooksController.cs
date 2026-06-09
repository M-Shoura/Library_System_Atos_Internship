using Library.Application.DTOs;
using Library.Application.Interfaces;
using Library.Domain.Entities;
using Library.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


namespace Library.Presentation.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class BooksController : ControllerBase
    {
        private readonly IBookServices _bookServices;

        public BooksController(IBookServices bookServices)
        {
            _bookServices = bookServices;
        }

        [HttpGet]
        public ActionResult<IReadOnlyList<Book>> GetBooks([FromQuery] int pageNumber=1, [FromQuery] int pageSize = 5, [FromQuery] string? title="")
        {
            return Ok(_bookServices.GetAllBooks(pageNumber,pageSize,title).ToList());
        }

        [HttpGet("{id}")]
        public ActionResult<Book> GetBook(int id)
        {
            var book = _bookServices.GetBook(id);
            return book is null ? NotFound() : Ok(book);
        }

        [Authorize(Roles ="Admin")]
        [HttpPost]
        public ActionResult AddBook(BookDTO bookDto)
        {
            var book = new Book() { 
                Author = bookDto.Author, 
                IsAvailable = bookDto.IsAvailable, 
                PublishedYear = bookDto.PublishedYear, 
                Title = bookDto.Title,
                Genre = bookDto.Genre,
                Description = bookDto.Description
            };

            _bookServices.AddBook(book);
            return Ok(book);
        }

        [Authorize(Roles ="Admin")]
        [HttpPut("{id}")]
        public ActionResult UpdateBook(int id, BookDTO bookDTO)
        {
            var book = _bookServices.GetBook(id);
            
            if (book is not null)
            {
                book.Title = bookDTO.Title;
                book.PublishedYear = bookDTO.PublishedYear;
                book.Author = bookDTO.Author;
                book.IsAvailable = bookDTO.IsAvailable;
                book.Genre = bookDTO.Genre;
                book.Description = bookDTO.Description;
                
                _bookServices.UpdateBook(book);
                return Ok(book);
            }
            else
            {
                return NotFound();
            }
        }

        [Authorize(Roles ="Admin")]
        [HttpDelete("{id}")]
        public ActionResult DeleteBook(int id)
        {
            var book = _bookServices.GetBook(id);
            if (book is not null)
            {
                _bookServices.DeleteBook(book);
                return Ok("Deleted !");
            }
            else
            {
                return NotFound();
            }
        }
    }
}
