using System.Threading.Tasks;

namespace Library.Application.Interfaces
{
    public interface IBookNotificationService
    {
        Task NotifyAdminsOfBorrow(string bookTitle, string memberName);
        Task NotifyUserOfAdminReturn(int memberId, string bookTitle);
        Task BroadcastBookStatusUpdate(int bookId, bool isAvailable);
    }
}
