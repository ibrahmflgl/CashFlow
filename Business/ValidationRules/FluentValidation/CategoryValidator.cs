using Entities.Concrete;
using FluentValidation;

namespace Business.ValidationRules.FluentValidation
{
    public class CategoryValidator : AbstractValidator<Category>
    {
        public CategoryValidator()
        {
            RuleFor(c => c.Name).NotEmpty().WithMessage("Kategori adı boş olamaz.");
            RuleFor(c => c.Name).MinimumLength(2).WithMessage("Kategori adı en az 2 karakter olmalıdır.");
            RuleFor(c => c.Type).NotEmpty().WithMessage("Kategori tipi (Income/Expense) belirtilmelidir.");
            RuleFor(c => c.Type)
                .Must(t => t == "Income" || t == "Expense")
                .WithMessage("Kategori tipi yalnızca Income veya Expense olabilir.");
        }
    }
}
