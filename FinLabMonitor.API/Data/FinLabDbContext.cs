using FinLabMonitor.API.Models;
using Microsoft.EntityFrameworkCore;

namespace FinLabMonitor.API.Data
{
    public class FinLabDbContext : DbContext
    {
        public FinLabDbContext(DbContextOptions<FinLabDbContext> options) : base(options) { }

        public DbSet<Usuario> Usuarios { get; set; }
        public DbSet<Projeto> Projetos { get; set; }
        public DbSet<ItemOrcamento> ItensOrcamento { get; set; }
    }
}