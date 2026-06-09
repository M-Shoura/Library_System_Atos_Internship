using Library.Application.DTOs;
using Library.Application.Interfaces;
using Library.Domain.Entities;
using Library.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Library.Presentation.Controllers
{
    [Authorize(Roles = "User")]
    [Route("[controller]")]
    [ApiController]
    public class BorrowReturnController : ControllerBase
    {
        private readonly IBookServices _bookServices;
        private readonly IBorrowServices _borrowServices;
        private readonly IBookNotificationService _bookNotificationService;

        public BorrowReturnController(IBookServices bookServices, IBorrowServices borrowServices, IBookNotificationService bookNotificationService)
        {
            _bookServices = bookServices;
            _borrowServices = borrowServices;
            _bookNotificationService = bookNotificationService;
        }

        [HttpGet("my-borrows")]
        public ActionResult<IReadOnlyList<BorrowRecordDetailDTO>> GetMyBorrows()
        {
            var memberId = GetCurrentMemberId();
            if (memberId is null)
                return Unauthorized("This user is not linked to a library member.");

            return Ok(_borrowServices.GetRecordsForMember(memberId.Value));
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("All")]
        public ActionResult<IReadOnlyList<BorrowRecordDetailDTO>> GetAllBorrowRecords(
            [FromQuery] int pageNumber = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] string? searchTerm = "")
        {
            return Ok(_borrowServices.GetAllRecords(pageNumber, pageSize, searchTerm));
        }

        [HttpPost("/Borrow")]
        public async Task<ActionResult> Borrow(BorrowRecordDTO borrowRecordDTO)
        {
            var memberId = GetCurrentMemberId();
            if (memberId is null)
                return Unauthorized("This user is not linked to a library member.");

            var book = _bookServices.GetBook(borrowRecordDTO.BookId);
            if (book is null)
                return NotFound("Book was not found.");

            if (!book.IsAvailable)
                return BadRequest("Book is already borrowed.");

            var borrowDate = DateTime.UtcNow;
            var borrowRecord = new BorrowRecord()
            {
                BookId = borrowRecordDTO.BookId,
                MemberId = memberId.Value,
                BorrowDate = borrowDate,
                DueDate = borrowDate.AddDays(14)
            };
            
            book.IsAvailable = false;
            _bookServices.UpdateBook(book);
            _borrowServices.Borrow(borrowRecord);
            await _bookNotificationService.BroadcastBookStatusUpdate(book.Id, book.IsAvailable);
            await _bookNotificationService.NotifyAdminsOfBorrow(book.Title, User.Identity?.Name ?? "A member");

            return Ok(new { message = "Borrowed successfully.", borrowRecord.Id, borrowRecord.DueDate });
        }

        [HttpPut("/Return")]
        public async Task<ActionResult> Return (BorrowRecordDTO borrowRecordDTO)
        {
            var memberId = GetCurrentMemberId();
            if (memberId is null)
                return Unauthorized("This user is not linked to a library member.");

            var book = _bookServices.GetBook(borrowRecordDTO.BookId);
            if (book is null)
                return NotFound("Book was not found.");

            var borrowRecord = _borrowServices.GetActiveRecord(borrowRecordDTO.BookId, memberId.Value);
            if (borrowRecord is null)
                return BadRequest("No active borrow record was found for this book.");

            if (book.IsAvailable)
                return BadRequest("Book is already marked as available.");

            book.IsAvailable = true;
            _bookServices.UpdateBook(book);
            borrowRecord.ReturnDate = DateTime.UtcNow;
            _borrowServices.Return(borrowRecord);
            await _bookNotificationService.BroadcastBookStatusUpdate(book.Id, book.IsAvailable);
            await _bookNotificationService.NotifyUserOfAdminReturn(memberId.Value, book.Title);
            
            return Ok(new { message = "Returned successfully." });
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("Return/{recordId}")]
        public async Task<ActionResult> ReturnByAdmin(int recordId)
        {
            var borrowRecord = _borrowServices.GetRecordById(recordId);
            if (borrowRecord is null)
                return NotFound("Borrow record was not found.");

            if (borrowRecord.ReturnDate is not null)
                return BadRequest("This borrow record is already returned.");

            var book = _bookServices.GetBook(borrowRecord.BookId);
            if (book is null)
                return NotFound("Book was not found.");

            book.IsAvailable = true;
            _bookServices.UpdateBook(book);
            borrowRecord.ReturnDate = DateTime.UtcNow;
            _borrowServices.Return(borrowRecord);

            await _bookNotificationService.BroadcastBookStatusUpdate(book.Id, book.IsAvailable);
            await _bookNotificationService.NotifyUserOfAdminReturn(borrowRecord.MemberId, book.Title);

            return Ok(new { message = "Returned successfully." });
        }

        private int? GetCurrentMemberId()
        {
            var memberIdClaim = User.FindFirstValue("MemberId");
            return int.TryParse(memberIdClaim, out var memberId) && memberId > 0 ? memberId : null;
        }
    }
}
