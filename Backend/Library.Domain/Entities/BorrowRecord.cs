using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Library.Domain.Entities
{
    public class BorrowRecord : BaseEntity
    {
        public Book Book { get; set; } = null!;
        public int BookId { get; set; }


        public Member Member { get; set; } = null!;
        public int MemberId { get; set; }


        public DateTime BorrowDate { get; set; }
        public DateTime DueDate { get; set; }
        public DateTime? ReturnDate { get; set; }
    }
}
