using System.Security.Claims;
using Business.Apstract;
using Business.Constants;
using Business.ValidationRules.FluentValidation;
using Core.Aspecst.Autofac.Validation;
using Core.Utilities.Results;
using Core.Utilities.Security.Hashing;
using Core.Utilities.Security.JWT;
using DataAccess.Abstract;
using Entities.Concrete;
using Entities.DTOs;

namespace Business.Concrete
{
    public class AuthManager : IAuthService
    {
        private readonly IUserDal _userDal;
        private readonly ITokenHelper _tokenHelper;

        public AuthManager(IUserDal userDal, ITokenHelper tokenHelper)
        {
            _userDal = userDal;
            _tokenHelper = tokenHelper;
        }

        [ValidationAspect(typeof(UserForRegisterDtoValidator))]
        public IDataResult<User> Register(UserForRegisterDto userForRegisterDto)
        {
            var userExists = UserExists(userForRegisterDto.Email);
            if (!userExists.Success)
            {
                return new ErrorDataResult<User>(userExists.Message);
            }

            HashingHelper.CreatePasswordHash(
                userForRegisterDto.Password,
                out byte[] passwordHash,
                out byte[] passwordSalt);

            var user = new User
            {
                Email = userForRegisterDto.Email.Trim().ToLowerInvariant(),
                FirstName = userForRegisterDto.FirstName.Trim(),
                LastName = userForRegisterDto.LastName.Trim(),
                PasswordHash = passwordHash,
                PasswordSalt = passwordSalt,
                Status = true
            };

            _userDal.Add(user);
            return new SuccessDataResult<User>(user, Messages.UserRegistered);
        }

        [ValidationAspect(typeof(UserForLoginDtoValidator))]
        public IDataResult<User> Login(UserForLoginDto userForLoginDto)
        {
            var user = _userDal.Get(u => u.Email == userForLoginDto.Email.Trim().ToLowerInvariant());
            if (user == null)
            {
                return new ErrorDataResult<User>(Messages.UserNotFound);
            }

            if (!user.Status)
            {
                return new ErrorDataResult<User>(Messages.UserPassive);
            }

            if (!HashingHelper.VerifyPasswordHash(userForLoginDto.Password, user.PasswordHash, user.PasswordSalt))
            {
                return new ErrorDataResult<User>(Messages.PasswordError);
            }

            return new SuccessDataResult<User>(user, Messages.SuccessfulLogin);
        }

        public IResult UserExists(string email)
        {
            var user = _userDal.Get(u => u.Email == email.Trim().ToLowerInvariant());
            if (user != null)
            {
                return new ErrorResult(Messages.UserAlreadyExists);
            }

            return new SuccessResult();
        }

        public IDataResult<AccessToken> CreateAccessToken(User user)
        {
            var claims = new List<Claim>
            {
                new(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new(ClaimTypes.Email, user.Email),
                new(ClaimTypes.Name, $"{user.FirstName} {user.LastName}")
            };

            var accessToken = _tokenHelper.CreateToken(claims);
            return new SuccessDataResult<AccessToken>(accessToken, Messages.AccessTokenCreated);
        }
    }
}
