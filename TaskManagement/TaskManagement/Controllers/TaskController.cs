using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskManagement.Data;
using TaskManagement.Models;

namespace TaskManagement.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class TaskController : ControllerBase
{
    private readonly AppDbContext _context;

    public TaskController(AppDbContext context)
    {
        _context = context;
    }

    private int GetUserId()
    {
        var claim =
            User.Claims.FirstOrDefault(
                x => x.Type == "name"
            );

        if (claim == null)
        {
            throw new Exception("User not found");
        }

        return int.Parse(claim.Value);
    }

    [HttpPost]
    public IActionResult CreateTask(TaskItem task)
    {
        task.UserId = GetUserId();

        _context.Tasks.Add(task);

        _context.SaveChanges();

        return Ok(task);
    }

    [HttpGet]
    public IActionResult GetTasks()
    {
        var userId = GetUserId();

        var tasks =
            _context.Tasks
            .Where(t => t.UserId == userId)
            .ToList();

        return Ok(tasks);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTask(
        int id,
        TaskItem updatedTask
    )
    {
        var userId = GetUserId();

        var task =
            await _context.Tasks.FindAsync(id);

        if (task == null)
        {
            return NotFound();
        }

        if (task.UserId != userId)
        {
            return Unauthorized();
        }

        task.Title =
            updatedTask.Title;

        task.Description =
            updatedTask.Description;

        task.DueDate =
            updatedTask.DueDate;

        task.IsCompleted =
            updatedTask.IsCompleted;

        await _context.SaveChangesAsync();

        return Ok(task);
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteTask(int id)
    {
        var userId = GetUserId();

        var task =
            _context.Tasks
            .FirstOrDefault(
                x =>
                x.Id == id &&
                x.UserId == userId
            );

        if (task == null)
        {
            return NotFound();
        }

        _context.Tasks.Remove(task);

        _context.SaveChanges();

        return Ok("Task Deleted");
    }
}