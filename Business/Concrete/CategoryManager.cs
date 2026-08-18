using Business.Apstract;
using Business.Constants;
using Business.ValidationRules.FluentValidation;
using Core.Aspecst.Autofac.Validation;
using Core.Utilities.Results;
using DataAccess.Abstract;
using Entities.Concrete;

namespace Business.Concrete
{
    public class CategoryManager : ICategoryService
    {
        ICategoryDal _categoryDal;

        public CategoryManager(ICategoryDal categoryDal)
        {
            _categoryDal = categoryDal;
        }

        [ValidationAspect(typeof(CategoryValidator))]
        public IResult Add(Category category)
        {
            var ruleResult = CheckIfCategoryNameExists(category.Name);
            if (!ruleResult.Success)
            {
                return ruleResult;
            }

            _categoryDal.Add(category);
            return new SuccessResult(Messages.CategoryAdded);
        }

        [ValidationAspect(typeof(CategoryValidator))]
        public IResult Update(Category category)
        {
            var ruleResult = CheckIfCategoryNameExists(category.Name, category.Id);
            if (!ruleResult.Success)
            {
                return ruleResult;
            }

            _categoryDal.Update(category);
            return new SuccessResult(Messages.CategoryUpdated);
        }

        public IResult Delete(Category category)
        {
            _categoryDal.Delete(category);
            return new SuccessResult(Messages.CategoryDeleted);
        }

        public IDataResult<List<Category>> GetAll()
        {
            return new SuccessDataResult<List<Category>>(_categoryDal.GetAll(), Messages.CategoriesListed);
        }

        public IDataResult<Category> GetById(int categoryId)
        {
            return new SuccessDataResult<Category>(_categoryDal.Get(c => c.Id == categoryId));
        }

        public IDataResult<List<Category>> GetByType(string type)
        {
            return new SuccessDataResult<List<Category>>(
                _categoryDal.GetAll(c => c.Type == type),
                Messages.CategoriesListedByType);
        }

        private IResult CheckIfCategoryNameExists(string categoryName, int? excludeCategoryId = null)
        {
            var exists = _categoryDal.GetAll(c =>
                c.Name == categoryName &&
                (!excludeCategoryId.HasValue || c.Id != excludeCategoryId.Value)).Any();

            if (exists)
            {
                return new ErrorResult(Messages.CategoryNameAlreadyExists);
            }

            return new SuccessResult();
        }
    }
}
