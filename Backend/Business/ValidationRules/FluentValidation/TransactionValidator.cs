using Entities.Concrete;
using FluentValidation;

namespace Business.ValidationRules.FluentValidation
{
    public class TransactionValidator : AbstractValidator<Transaction>
    {
        public TransactionValidator()
        {
            RuleFor(t => t.Amount).GreaterThan(0).WithMessage("İşlem tutarı 0'dan büyük olmalıdır.");
            RuleFor(t => t.CategoryId).NotEmpty().WithMessage("Kategori seçilmelidir.");
            RuleFor(t => t.Description).NotEmpty().WithMessage("Açıklama boş geçilemez.");
            RuleFor(t => t.Type).NotEmpty().WithMessage("İşlem tipi belirtilmelidir.");
            RuleFor(t => t.Type)
                .Must(t => t == "Income" || t == "Expense")
                .WithMessage("İşlem tipi yalnızca Income veya Expense olabilir.");
            RuleFor(t => t.TransactionDate).NotEmpty().WithMessage("İşlem tarihi belirtilmelidir.");
        }
    }
}
