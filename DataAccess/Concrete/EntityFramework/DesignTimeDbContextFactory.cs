using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace DataAccess.Concrete.EntityFramework
{
    public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<CashFlowContext>
    {
        public CashFlowContext CreateDbContext(string[] args)
        {
            var optionsBuilder = new DbContextOptionsBuilder<CashFlowContext>();
            optionsBuilder.UseNpgsql(DbConnectionSettings.GetConnectionString());
            return new CashFlowContext(optionsBuilder.Options);
        }
    }
}
