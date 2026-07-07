using System;
using System.Collections.Generic;

namespace FinLabMonitor.API.Models
{
    public class Projeto 
    {
        public int Id { get; set; }
        public int UsuarioId { get; set; }
        public string Nome { get; set; }
        public string Descricao { get; set; }
        public DateTime DataInicio { get; set; }
        
        public Usuario Usuario { get; set; } 
        public ICollection<ItemOrcamento> ItensOrcamento { get; set; }
    }
}