using System.ComponentModel.DataAnnotations;

namespace TodosAPI.Models
{
    public class TodosModel
    {
        [Key]
        public int Id { get; set; }
        public string Todos { get; set; }
        public bool Completed { get; set; }
    }
}
