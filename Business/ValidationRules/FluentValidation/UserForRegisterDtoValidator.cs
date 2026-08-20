using Entities.DTOs;
using FluentValidation;

namespace Business.ValidationRules.FluentValidation
{
    public class UserForRegisterDtoValidator : AbstractValidator<UserForRegisterDto>
    {
        public UserForRegisterDtoValidator()
        {
            RuleFor(u => u.Email).NotEmpty().EmailAddress().WithMessage("Geçerli bir e-posta giriniz.");
            RuleFor(u => u.Password).NotEmpty().MinimumLength(6).WithMessage("Şifre en az 6 karakter olmalıdır.");
            RuleFor(u => u.FirstName).NotEmpty().MinimumLength(2).WithMessage("Ad en az 2 karakter olmalıdır.");
            RuleFor(u => u.LastName).NotEmpty().MinimumLength(2).WithMessage("Soyad en az 2 karakter olmalıdır.");
        }
    }
}
