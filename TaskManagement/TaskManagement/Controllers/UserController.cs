using Microsoft.AspNetCore.Mvc;
using TaskManagement.Data;

using TaskManagement.Models;
using BCrypt.Net;

namespace TaskManagement.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UserController : ControllerBase
{
    private readonly AppDbContext _context;

    public UserController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public IActionResult CreateUser(
 User user)
    {

        if (!ModelState.IsValid)
        {
            return BadRequest(
            ModelState);
        }

        var existingUser =
        _context.Users
        .FirstOrDefault(
        u => u.Email ==
        user.Email);

        if (existingUser != null)
        {
            return BadRequest(
            "Email already exists");
        }
        user.Password =
         BCrypt.Net.BCrypt
              .HashPassword(
               user.Password);

        _context.Users
        .Add(user);

        _context
        .SaveChanges();

        return Ok(user);
    }

    [HttpGet]
    public IActionResult GetUsers()
    {
        var users =
        _context.Users.ToList();

        return Ok(users);
    }
    [HttpPut("{id}")]
    public IActionResult UpdateUser(
int id,User updatedUser)
    {
        var user =
        _context.Users.Find(id);

        if (user == null)
        {
            return NotFound();
        }

        user.Name =
        updatedUser.Name;

        user.Email =
        updatedUser.Email;

        user.Password =
        updatedUser.Password;

        _context.SaveChanges();

        return Ok(user);
    }
    [HttpDelete("{id}")]
    public IActionResult DeleteUser(int id)
    {
        var user =
        _context.Users.Find(id);

        if (user == null)
        {
            return NotFound();
        }

        _context.Users.Remove(user);

        _context.SaveChanges();

        return Ok("User Deleted");
    }
}
