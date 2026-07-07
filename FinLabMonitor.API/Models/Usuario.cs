using System;
using System.Collections.Generic;

namespace FinLabMonitor.API.Models
{
    public class Usuario
    {
        public int Id { get; set; }
        public string Nome { get; set; }
        public string Email { get; set; }
        public string SenhaHash { get; set; }
        public DateTime DataCriacao { get; set; } = DateTime.Now;

        public ICollection<Projeto> Projetos { get; set; }
    }
}