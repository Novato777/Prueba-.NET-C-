using PruebaTecnica.API.Models;

namespace PruebaTecnica.API.Services
{
    public interface IProductoService
    {
        Task<IEnumerable<Producto>> ObtenerTodos(string? orden);
        Task<Producto?> ObtenerPorId(int id);
        Task<Producto> Crear(Producto producto);
        Task<bool> Actualizar(int id, Producto producto);
        Task<bool> Eliminar(int id);
    }
}
