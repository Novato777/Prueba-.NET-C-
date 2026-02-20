using Microsoft.AspNetCore.Mvc;
using PruebaTecnica.API.Models;
using PruebaTecnica.API.Services;

namespace PruebaTecnica.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductosController : ControllerBase
    {
        private readonly IProductoService _productoService;

        public ProductosController(IProductoService productoService)
        {
            _productoService = productoService;
        }

       
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Producto>>> GetProductos(string? orden)
        {
            var productos = await _productoService.ObtenerTodos(orden);
            return Ok(productos);
        }

        //
        [HttpGet("{id}")]
        public async Task<ActionResult<Producto>> GetProducto(int id)
        {
            var producto = await _productoService.ObtenerPorId(id);

            if (producto == null)
                return NotFound();

            return Ok(producto);
        }

        
        [HttpPost]
        public async Task<ActionResult<Producto>> PostProducto(Producto producto)
        {
            var nuevoProducto = await _productoService.Crear(producto);

            return CreatedAtAction(nameof(GetProducto), new { id = nuevoProducto.Id }, nuevoProducto);
        }

        
        [HttpPut("{id}")]
        public async Task<IActionResult> PutProducto(int id, Producto producto)
        {
            var actualizado = await _productoService.Actualizar(id, producto);

            if (!actualizado)
                return NotFound();

            return NoContent();
        }

        
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProducto(int id)
        {
            var eliminado = await _productoService.Eliminar(id);

            if (!eliminado)
                return NotFound();

            return NoContent();
        }
    }
}
