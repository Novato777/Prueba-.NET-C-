using Microsoft.EntityFrameworkCore;
using PruebaTecnica.API.Data;
using PruebaTecnica.API.Models;

namespace PruebaTecnica.API.Services
{
    public class ProductoService : IProductoService
    {
        private readonly ApplicationDbContext _context;

        public ProductoService(ApplicationDbContext context)
        {
            _context = context;
        }
        
    

        public async Task<IEnumerable<Producto>> ObtenerTodos(string? orden)
        {
            
            IQueryable<Producto> query = _context.Productos.AsQueryable().Include(p => p.Imagenes);

            if (!string.IsNullOrEmpty(orden))
            {
                if (orden.ToLower() == "precio_asc")
                    query = query.OrderBy(p => p.Precio);
                else if (orden.ToLower() == "precio_desc")
                    query = query.OrderByDescending(p => p.Precio);
            }

            return await query.ToListAsync();
        }

        public async Task<Producto?> ObtenerPorId(int id)
        {
            return await _context.Productos
                .Include(p => p.Imagenes)
                .FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<Producto> Crear(Producto producto)
        {
            producto.FechaCreacion = DateTime.UtcNow;

            _context.Productos.Add(producto);
            await _context.SaveChangesAsync();
            return producto;
        }

        public async Task<bool> Actualizar(int id, Producto producto)
        {
            var existente = await _context.Productos.FindAsync(id);
            if (existente == null)
                return false;

            existente.Nombre = producto.Nombre;
            existente.Descripcion = producto.Descripcion;
            existente.Precio = producto.Precio;
            existente.Estado = producto.Estado;

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> Eliminar(int id)
        {
            var producto = await _context.Productos.FindAsync(id);
            if (producto == null)
                return false;

            _context.Productos.Remove(producto);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
