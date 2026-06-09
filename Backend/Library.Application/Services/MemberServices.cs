using Library.Application.Interfaces;
using Library.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Library.Application.Services
{
    public class MemberServices : IMemberServices
    {
        private readonly IGenericRepository<Member> _memberRepo;

        public MemberServices(IGenericRepository<Member> memberRepo)
        {
            _memberRepo = memberRepo;
        }
        public IEnumerable<Member> GetAllMembers()
        {
            return _memberRepo.GetAll();
        }
        public Member AddMember(Member member)
        {
            return _memberRepo.Add(member);
        }
    }
}
