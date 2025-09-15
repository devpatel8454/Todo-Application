using Microsoft.EntityFrameworkCore;
using TodosAPI.Models;

namespace TodosAPI.Data
{
    public class TodoContext : DbContext
    {
        public TodoContext(DbContextOptions<TodoContext> option) : base (option){ }
        public DbSet<TodosModel> Todos { get; set; }
    }
}
