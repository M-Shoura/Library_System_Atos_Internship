using Library.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Library.Application.DTOs
{
    public class BorrowRecordDTO
    {
        public int BookId { get; set; }
        public int MemberId { get; set; }
    }
}
