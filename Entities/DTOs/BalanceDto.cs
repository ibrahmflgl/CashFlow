using Core.Entities;

namespace Entities.DTOs
{
    public class BalanceDto : IDto
    {
        public decimal TotalIncome { get; set; }
        public decimal TotalExpense { get; set; }
        public decimal Balance { get; set; }
    }
}
