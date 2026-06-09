using Library.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;

namespace Library.Application.Interfaces
{
    public interface IGenericRepository<T> where T : BaseEntity
    {
        public T? GetById(int id);
        public T? GetByExpression(Expression<Func<T, bool>> predicate);
        public IEnumerable<T> GetAll();
        public T Add(T entity);
        public T Update(T entity);
        public void Delete(T entity);
    }
}
