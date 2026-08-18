using Core.Entities;
using System.Text.Json.Serialization;

namespace Entities.Concrete
{
    public class Transaction : IEntity
    {
        public int Id { get; set; }
        public int CategoryId { get; set; }
        public string Type { get; set; }
        public decimal Amount { get; set; }
        public DateTime TransactionDate { get; set; }
        public string Description { get; set; }
        public DateTime CreatedDate { get; set; }

        [JsonIgnore]
        public Category? Category { get; set; }
    }
}
