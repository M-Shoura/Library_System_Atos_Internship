using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;
using System.Security.Claims;

namespace Library.Application.Hubs
{
    [Authorize]
    public class BorrowHub : Hub
    {
        public override async Task OnConnectedAsync()
        {
            if (Context.User?.IsInRole("Admin") == true)
            {
                await Groups.AddToGroupAsync(Context.ConnectionId, "Admins");
            }

            var memberId = Context.User?.FindFirstValue("MemberId");
            if (!string.IsNullOrWhiteSpace(memberId) && memberId != "0")
            {
                await Groups.AddToGroupAsync(Context.ConnectionId, $"User_{memberId}");
            }

            await base.OnConnectedAsync();
        }
    }
}
