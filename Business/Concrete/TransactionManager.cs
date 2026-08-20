using Business.Apstract;
using Business.Constants;
using Business.ValidationRules.FluentValidation;
using Core.Aspecst.Autofac.Validation;
using Core.Utilities.Results;
using DataAccess.Abstract;
using Entities.Concrete;
using Entities.DTOs;

namespace Business.Concrete
{
    public class TransactionManager : ITransactionService
    {
        private readonly ITransactionDal _transactionDal;
        private readonly ICategoryDal _categoryDal;

        public TransactionManager(ITransactionDal transactionDal, ICategoryDal categoryDal)
        {
            _transactionDal = transactionDal;
            _categoryDal = categoryDal;
        }

        [ValidationAspect(typeof(TransactionValidator))]
        public IResult Add(Transaction transaction)
        {
            NormalizeDates(transaction);
            transaction.CreatedDate = DateTime.UtcNow;

            var categoryRule = CheckCategoryForTransaction(transaction);
            if (!categoryRule.Success)
            {
                return categoryRule;
            }

            var amountRule = CheckIfAmountExceedsLimit(transaction.Amount);
            if (!amountRule.Success)
            {
                return amountRule;
            }

            _transactionDal.Add(transaction);
            return new SuccessResult(Messages.TransactionAdded);
        }

        [ValidationAspect(typeof(TransactionValidator))]
        public IResult Update(Transaction transaction)
        {
            NormalizeDates(transaction);

            var categoryRule = CheckCategoryForTransaction(transaction);
            if (!categoryRule.Success)
            {
                return categoryRule;
            }

            var amountRule = CheckIfAmountExceedsLimit(transaction.Amount);
            if (!amountRule.Success)
            {
                return amountRule;
            }

            _transactionDal.Update(transaction);
            return new SuccessResult(Messages.TransactionUpdated);
        }

        public IResult Delete(Transaction transaction)
        {
            _transactionDal.Delete(transaction);
            return new SuccessResult(Messages.TransactionDeleted);
        }

        public IDataResult<List<Transaction>> GetAll()
        {
            return new SuccessDataResult<List<Transaction>>(_transactionDal.GetAll(), Messages.TransactionsListed);
        }

        public IDataResult<Transaction> GetById(int transactionId)
        {
            return new SuccessDataResult<Transaction>(_transactionDal.Get(t => t.Id == transactionId));
        }

        public IDataResult<List<Transaction>> GetByType(string type)
        {
            return new SuccessDataResult<List<Transaction>>(
                _transactionDal.GetAll(t => t.Type == type),
                Messages.TransactionsListedByType);
        }

        public IDataResult<List<Transaction>> GetByCategoryId(int categoryId)
        {
            return new SuccessDataResult<List<Transaction>>(
                _transactionDal.GetAll(t => t.CategoryId == categoryId),
                Messages.TransactionsListedByCategory);
        }

        public IDataResult<List<Transaction>> GetByDateRange(DateTime startDate, DateTime endDate)
        {
            return new SuccessDataResult<List<Transaction>>(
                _transactionDal.GetAll(t => t.TransactionDate >= startDate && t.TransactionDate <= endDate),
                Messages.TransactionsListedByDateRange);
        }

        public IDataResult<BalanceDto> GetBalanceSummary()
        {
            var allTransactions = _transactionDal.GetAll();

            var totalIncome = allTransactions.Where(t => t.Type == "Income").Sum(t => t.Amount);
            var totalExpense = allTransactions.Where(t => t.Type == "Expense").Sum(t => t.Amount);

            var summary = new BalanceDto
            {
                TotalIncome = totalIncome,
                TotalExpense = totalExpense,
                Balance = totalIncome - totalExpense
            };

            return new SuccessDataResult<BalanceDto>(summary, Messages.BalanceSummaryCalculated);
        }

        public IDataResult<List<MonthlyBalanceDto>> GetMonthlySummary(int monthCount = 6)
        {
            if (monthCount < 1)
            {
                monthCount = 6;
            }

            if (monthCount > 24)
            {
                monthCount = 24;
            }

            var today = DateTime.UtcNow.Date;
            var startMonth = new DateTime(today.Year, today.Month, 1, 0, 0, 0, DateTimeKind.Utc).AddMonths(-(monthCount - 1));
            var endExclusive = startMonth.AddMonths(monthCount);

            var transactions = _transactionDal.GetAll(t =>
                t.TransactionDate >= startMonth && t.TransactionDate < endExclusive);

            var culture = new System.Globalization.CultureInfo("tr-TR");
            var result = new List<MonthlyBalanceDto>();

            for (var i = 0; i < monthCount; i++)
            {
                var monthDate = startMonth.AddMonths(i);
                var monthTransactions = transactions.Where(t =>
                    t.TransactionDate.Year == monthDate.Year &&
                    t.TransactionDate.Month == monthDate.Month);

                result.Add(new MonthlyBalanceDto
                {
                    Year = monthDate.Year,
                    Month = monthDate.Month,
                    MonthLabel = monthDate.ToString("MMM yyyy", culture),
                    TotalIncome = monthTransactions.Where(t => t.Type == "Income").Sum(t => t.Amount),
                    TotalExpense = monthTransactions.Where(t => t.Type == "Expense").Sum(t => t.Amount)
                });
            }

            return new SuccessDataResult<List<MonthlyBalanceDto>>(result, Messages.MonthlySummaryCalculated);
        }

        private IResult CheckCategoryForTransaction(Transaction transaction)
        {
            var category = _categoryDal.Get(c => c.Id == transaction.CategoryId);
            if (category == null)
            {
                return new ErrorResult(Messages.CategoryNotFound);
            }

            if (!category.IsActive)
            {
                return new ErrorResult(Messages.CategoryNotActive);
            }

            if (category.Type != transaction.Type)
            {
                return new ErrorResult(Messages.CategoryTypeMismatch);
            }

            return new SuccessResult();
        }

        private IResult CheckIfAmountExceedsLimit(decimal amount)
        {
            if (amount > 1000000)
            {
                return new ErrorResult(Messages.AmountExceedsLimit);
            }

            return new SuccessResult();
        }

        private static void NormalizeDates(Transaction transaction)
        {
            transaction.TransactionDate = DateTime.SpecifyKind(
                transaction.TransactionDate.Date,
                DateTimeKind.Utc);

            if (transaction.CreatedDate != default)
            {
                transaction.CreatedDate = DateTime.SpecifyKind(
                    transaction.CreatedDate,
                    DateTimeKind.Utc);
            }
        }
    }
}
