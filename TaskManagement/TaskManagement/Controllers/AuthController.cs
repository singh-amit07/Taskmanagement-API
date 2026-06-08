using Microsoft.AspNetCore.Mvc;
using TaskManagement.Data;
using TaskManagement.DTOs;
using Microsoft.IdentityModel.Tokens;

using System.IdentityModel.Tokens.Jwt;

using System.Security.Claims;

using System.Text;

namespace TaskManagement.Controllers;


[ApiController]
[Route("api/[controller]")]

public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;

    public AuthController(
        AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("login")]
    public IActionResult Login(
 LoginDTO login)
    {
        var user =
        _context.Users
        .FirstOrDefault(
        u =>
        u.Email ==
        login.Email
        );

        if (
            user == null
            ||
            !BCrypt.Net.BCrypt.Verify(
            login.Password,
            user.Password
            )
          )
        {
            return BadRequest(
            "Invalid Login");
        }

        var claims =

new[]
{

new Claim(
"name",
user.Id.ToString()
)

};

        var key =

        new SymmetricSecurityKey(

        Encoding.UTF8
        .GetBytes(

        "thisisaverylongsecretkeyforjwtauthentication123456789"

        )

        );

        var creds =

        new SigningCredentials(

        key,

        SecurityAlgorithms
        .HmacSha256

        );

        var token =

        new JwtSecurityToken(

        claims:
        claims,

        expires:

        DateTime.Now
        .AddDays(1),

        signingCredentials:
        creds

        );

        var jwt =

        new JwtSecurityTokenHandler()

        .WriteToken(
        token
        );

        return Ok(

        new
        {

            token = jwt

        }

        );
    }
}