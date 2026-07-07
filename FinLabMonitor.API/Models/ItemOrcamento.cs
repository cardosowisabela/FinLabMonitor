using System;

namespace FinLabMonitor.API.Models
{
    public class ItemOrcamento
    {
        public int Id { get; set; }
        public int ProjetoId { get; set; }
        public string Tipo { get; set; } // "Orcado" ou "Realizado"
        public string Categoria { get; set; }
        public string Descricao { get; set; }
        public decimal ValorUnitario { get; set; }
        public int Quantidade { get; set; }
        public decimal ValorTotal { get; set; }
        public DateTime DataRegistro { get; set; } = DateTime.Now;

        public Projeto? Projeto { get; set; }
    }
}