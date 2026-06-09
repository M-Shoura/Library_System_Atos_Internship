using Library.Application.Interfaces;
using Library.Domain.Entities;
using Library.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;

namespace Library.Infrastructure
{
    public class GenericRepository<T> : IGenericRepository<T> where T : BaseEntity 
    {
        private readonly LibraryDbContext _dbContext;

        public GenericRepository(LibraryDbContext dbContext)
        {
            _dbContext = dbContext;
        }
        public T? GetById(int id)
        {
            return _dbContext.Set<T>().AsNoTracking().FirstOrDefault(x => x.Id == id);
        }
        public T? GetByExpression(Expression<Func<T, bool>> predicate)
        {
            return _dbContext.Set<T>().OrderBy(x => x.Id).LastOrDefault(predicate);
        }
        public IEnumerable<T> GetAll()
        {
            return _dbContext.Set<T>().AsNoTracking().ToList();
        }
        public T Add(T entity)
        {
            _dbContext.Set<T>().Add(entity);
            _dbContext.SaveChanges();
            return entity;
        }
        public T Update(T entity)
        {
            _dbContext.Set<T>().Update(entity);
            _dbContext.SaveChanges();
            return entity;
        }
        public void Delete(T entity)
        {
            _dbContext.Set<T>().Remove(entity);
            _dbContext.SaveChanges();
        }
    }
}