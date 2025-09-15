using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using TodosAPI.Models;
using Microsoft.Data.SqlClient;
using System.Data;
using Microsoft.EntityFrameworkCore;
using TodosAPI.Data;
using Microsoft.VisualBasic;
using System.Threading.Tasks;

namespace TodosAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TodosAPIController : ControllerBase
    {   
        private readonly TodoContext _todoContext;

        public TodosAPIController(TodoContext todoContext)
        {
            _todoContext = todoContext; 
            
        }

        [HttpPost]
        public IActionResult TodoInsert(TodosModel t)
        {
            var todos = _todoContext.Database
                .ExecuteSqlRaw("EXEC InsertTodo @p0 , @p1",
                t.Todos,
                t.Completed);

            if (todos > 0)
            {
                return Ok(new { message = "Insert Successfully !!", todo = t });
            }
            else
            {
                return Ok(new { message = "Not Inserted" });
            }
        }

        [HttpGet]
        public async Task<IActionResult> TodoDisplay()
        {
            var todos = await _todoContext.Todos
                   .FromSqlRaw("EXEC DisplayTodo")
                   .ToListAsync();

            return Ok(todos);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> TodoDisplay(int id)
        {
            var todos = await _todoContext.Todos
                   .FromSqlRaw("EXEC DisplayTodoById @p0" , id)
                   .ToListAsync();

            return Ok(todos);
        }

        [HttpDelete("{id}")]
        public IActionResult TodoDelete(int id)
        {
            var todos =  _todoContext.Database
                .ExecuteSqlRaw("EXEC DeleteTodo @p0", id);

            if (todos > 0)
            {
                return Ok(new {message = "Delete Successfully" });
            }
            else
            {
                return Ok(new { message = "Not Found" });
            }
        }

        [HttpPut("{id}")]
        public IActionResult TodoUpdate(TodosModel t)
        {
            var todos = _todoContext.Database
                .ExecuteSqlRaw("EXEC UpdateTodo @p0 , @p1 , @p2",
                t.Id,
                t.Todos,
                t.Completed);   

            if (todos > 0)
            {
                return Ok(new { message = "Update Successfully" });
            }
            else
            {
                return Ok(new { message = "Not Found" });
            }

        }
    }
}
