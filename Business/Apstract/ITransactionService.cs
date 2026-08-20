using Core.Utilities.Results;
using Entities.Concrete;
using Entities.DTOs;

namespace Business.Apstract
{
    public interface ITransactionService
    {
        IResult Add(Transaction transaction);
        IResult Update(Transaction transaction);
        IResult Delete(Transaction transaction);
        IDataResult<List<Transaction>> GetAll();
        IDataResult<Transaction> GetById(int transactionId);
        IDataResult<List<Transaction>> GetByType(string type);
        IDataResult<List<Transaction>> GetByCategoryId(int categoryId);
        IDataResult<List<Transaction>> GetByDateRange(DateTime startDate, DateTime endDate);
        IDataResult<BalanceDto> GetBalanceSummary();
        IDataResult<List<MonthlyBalanceDto>> GetMonthlySummary(int monthCount = 6);
    }
}
