using Core.DataAccess.EntityFramework;
using DataAccess.Abstract;
using DataAccess.EntityFramework.Context;
using Entities.Concrete;

namespace DataAccess.EntityFramework.Repositories
{
    public class EfCategoryDal : EfEntityRepositoryBase<Category, CashFlowContext>, ICategoryDal
    {
    }
}
