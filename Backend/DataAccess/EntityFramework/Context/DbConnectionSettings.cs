using Microsoft.Extensions.Configuration;

namespace DataAccess.EntityFramework.Context
{
    internal static class DbConnectionSettings
    {
        public static string GetConnectionString()
        {
            var configuration = new ConfigurationBuilder()
                .SetBasePath(AppContext.BaseDirectory)
                .AddJsonFile("appsettings.json", optional: true)
                .AddJsonFile("appsettings.Development.json", optional: true)
                .Build();

            return configuration.GetConnectionString("CashFlowDb")
                ?? throw new InvalidOperationException(
                    "CashFlowDb bağlantı dizesi yapılandırılmamış.");
        }
    }
}
