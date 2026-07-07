using FinLabMonitor.API.Data;
using FinLabMonitor.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace FinLabMonitor.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ItensOrcamentoController : ControllerBase
    {
        private readonly FinLabDbContext _context;

        public ItensOrcamentoController(FinLabDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<ActionResult<ItemOrcamento>> PostItem(ItemOrcamento item)
        {
            _context.ItensOrcamento.Add(item);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetItensPorProjeto), new { projetoId = item.ProjetoId }, item);
        }

        [HttpGet("projeto/{projetoId}")]
        public async Task<ActionResult<IEnumerable<ItemOrcamento>>> GetItensPorProjeto(int projetoId)
        {
            return await _context.ItensOrcamento.Where(i => i.ProjetoId == projetoId).ToListAsync();
        }

        [HttpGet("dashboard/{projetoId}")]
        public async Task<ActionResult<object>> GetDashboardMétricas(int projetoId)
        {
            var itensProjeto = await _context.ItensOrcamento.Where(i => i.ProjetoId == projetoId).ToListAsync();

            if (!itensProjeto.Any()) return NotFound("Nenhum item encontrado.");

            var totalOrcado = itensProjeto.Where(i => i.Tipo == "Orcado").Sum(i => i.ValorTotal);
            var totalRealizado = itensProjeto.Where(i => i.Tipo == "Realizado").Sum(i => i.ValorTotal);
            var saldoFinal = totalOrcado - totalRealizado;

            return Ok(new 
            {
                ProjetoId = projetoId,
                TotalOrcado = totalOrcado,
                TotalRealizado = totalRealizado,
                SaldoFinal = saldoFinal,
                PercentualGasto = totalOrcado > 0 ? (totalRealizado / totalOrcado) * 100 : 0
            });
        }
    }
}