using Core.DataAccess.EntityFramework;
using DataAccess.Abstract;
using DataAccess.EntityFramework.Context;
using Entities.Concrete;

namespace DataAccess.EntityFramework.Repositories
{
    public class EfTransactionDal : EfEntityRepositoryBase<Transaction, CashFlowContext>, ITransactionDal
    {
    }
}
