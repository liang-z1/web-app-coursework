using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using System;
using System.Collections.Generic;
using System.Linq;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();

var db = new TaskDatabase();

db.New.Add(new TaskItem { Id = "1", Description = "Complete project documentation", Created = "2025-10-29" });
db.Progress.Add(new TaskItem { Id = "2", Description = "Review code changes", Created = "2025-10-28" });
db.Finished.Add(new TaskItem { Id = "3", Description = "Submit weekly report", Created = "2025-10-27" });

app.MapGet("/api/tasks", () => {
    return Results.Ok(new {
        @new = db.New,
        progress = db.Progress,
        finished = db.Finished
    });
});

app.MapPost("/api/tasks", (TaskItem task) => {
    task.Id = "task_" + DateTime.Now.Ticks;
    task.Created = DateTime.Now.ToString("yyyy-MM-dd");
    db.New.Add(task);
    return Results.Ok(task);
});

app.MapPut("/api/tasks/move", (MoveRequest req) => {
    var task = db.New.FirstOrDefault(t => t.Id == req.Id);
    if (task != null) db.New.Remove(task);

    if (task == null)
    {
        task = db.Progress.FirstOrDefault(t => t.Id == req.Id);
        if (task != null) db.Progress.Remove(task);
    }

    if (task == null)
    {
        task = db.Finished.FirstOrDefault(t => t.Id == req.Id);
        if (task != null) db.Finished.Remove(task);
    }

    if (task != null)
    {
        if (req.TargetStatus == "new") db.New.Add(task);
        else if (req.TargetStatus == "progress") db.Progress.Add(task);
        else if (req.TargetStatus == "finished") db.Finished.Add(task);
        return Results.Ok(task);
    }
    return Results.NotFound();
});

app.MapDelete("/api/tasks/{id}", (string id) => {
    db.New.RemoveAll(t => t.Id == id);
    db.Progress.RemoveAll(t => t.Id == id);
    db.Finished.RemoveAll(t => t.Id == id);
    return Results.Ok();
});

app.Run();


class TaskItem
{
    public string Id { get; set; }
    public string Description { get; set; }
    public string Created { get; set; }
}

class TaskDatabase
{
    public List<TaskItem> New { get; set; } = new List<TaskItem>();
    public List<TaskItem> Progress { get; set; } = new List<TaskItem>();
    public List<TaskItem> Finished { get; set; } = new List<TaskItem>();
}

class MoveRequest
{
    public string Id { get; set; }
    public string TargetStatus { get; set; }
}
