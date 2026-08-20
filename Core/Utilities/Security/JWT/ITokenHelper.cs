using System.Security.Claims;

namespace Core.Utilities.Security.JWT
{
    public interface ITokenHelper
    {
        AccessToken CreateToken(IEnumerable<Claim> claims);
    }
}
