using FluentValidation;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

namespace WebAPI.Filters
{
    public class ValidationExceptionFilter : IExceptionFilter
    {
        public void OnException(ExceptionContext context)
        {
            if (context.Exception is not ValidationException validationException)
            {
                return;
            }

            var message = string.Join(" ", validationException.Errors.Select(e => e.ErrorMessage));
            context.Result = new BadRequestObjectResult(new
            {
                Success = false,
                Message = message
            });
            context.ExceptionHandled = true;
        }
    }
}
