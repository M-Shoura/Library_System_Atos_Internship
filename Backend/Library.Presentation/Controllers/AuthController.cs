using Library.Application.DTOs;
using Library.Application.Interfaces;
using Library.Domain.Entities;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace Library.Presentation.Controllers
{
    [Route("auth")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly SignInManager<ApplicationUser> _signInManager;
        private readonly IAuthService _authService;
        private readonly IMemberServices _memberServices;

        public AuthController(UserManager<ApplicationUser> userManager, SignInManager<ApplicationUser> signInManager, IAuthService authService, IMemberServices memberServices)
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _authService = authService;
            _memberServices = memberServices;
        }

        [HttpPost("login")]
        public async Task<ActionResult<UserDTO>> Login(LoginDTO model)
        {
            var user = await _userManager.FindByEmailAsync(model.Email);
            if (user == null)
            {
                return NotFound();
            }

            var result = await _signInManager.CheckPasswordSignInAsync(user, model.Password, false);

            if (!result.Succeeded)
            {
                return Unauthorized();
            }

            return Ok(new UserDTO()
            {
                DisplayName = user.UserName ?? string.Empty,
                Email = user.Email ?? string.Empty,
                Token = await _authService.CreateTokenAsync(user, _userManager)
            });
        }

        [HttpPost("register")]
        public async Task<ActionResult<UserDTO>> Register(RegisterDTO model)
        {
            bool UsedEmail = await _userManager.FindByEmailAsync(model.Email) is not null;
            if (UsedEmail)
                return BadRequest();


            var user = new ApplicationUser()
            {
                UserName = model.DisplayName,
                Email = model.Email,
                PhoneNumber = model.Phone,
            };

            var result = await _userManager.CreateAsync(user, model.Password);
            if (!result.Succeeded)
                return BadRequest(result.Errors);

            var member = _memberServices.AddMember(new Member
            {
                Name = model.DisplayName,
                Email = model.Email,
                UserId = user.Id
            });

            user.MemberId = member.Id;
            var updateResult = await _userManager.UpdateAsync(user);
            if (!updateResult.Succeeded)
                return BadRequest(updateResult.Errors);


            if (model.Email.Contains("@atos.net"))
                await _userManager.AddToRoleAsync(user, "Admin");
            else
                await _userManager.AddToRoleAsync(user, "User");


            return Ok(new UserDTO()
            {
                DisplayName = user.UserName ?? string.Empty,
                Email = user.Email ?? string.Empty,
                Token = await _authService.CreateTokenAsync(user, _userManager)
            });
        }
    }
}
