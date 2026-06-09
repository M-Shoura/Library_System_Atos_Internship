using Library.Application.Hubs;
using Library.Application.Interfaces;
using Microsoft.AspNetCore.SignalR;
using System.Threading.Tasks;

namespace Library.Application.Services
{
    public class BookNotificationService : IBookNotificationService
    {
        private readonly IHubContext<BorrowHub> _hubContext;

        public BookNotificationService(IHubContext<BorrowHub> hubContext)
        {
            _hubContext = hubContext;
        }

        public async Task NotifyAdminsOfBorrow(string bookTitle, string memberName)
        {
            var message = $"{memberName} just borrowed the book: '{bookTitle}'.";
            await _hubContext.Clients.Group("Admins").SendAsync("bookBorrowed", message);
        }

        public async Task NotifyUserOfAdminReturn(int memberId, string bookTitle)
        {
            var message = $"Your return for '{bookTitle}' has been confirmed.";
            await _hubContext.Clients.Group($"User_{memberId}").SendAsync("bookReturned", message);
        }

        public async Task BroadcastBookStatusUpdate(int bookId, bool isAvailable)
        {
            await _hubContext.Clients.All.SendAsync("updateBookStatus", new { bookId, isAvailable });
        }
    }
}
