using Library.Application.DTOs;
using Library.Application.Interfaces;
using Library.Application.Services;
using Library.Domain.Entities;
using Library.Infrastructure;
using Microsoft.AspNetCore.Mvc;

namespace Library.Presentation.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class MembersController : ControllerBase
    {
        private readonly IMemberServices _memberServices;

        public MembersController(IMemberServices memberServices)
        {
            _memberServices = memberServices;
        }

        [HttpGet]
        public ActionResult<IReadOnlyList<Book>> GetBooks()
        {
            return Ok(_memberServices.GetAllMembers().ToList());
        }

        [HttpPost]
        public ActionResult AddMember(MemberDTO memberDto)
        {
            var member = new Member()
            {
                Name = memberDto.Name,
                Email = memberDto.Email,
            };

            _memberServices.AddMember(member);
            return Ok(member);
        }
    }
}
