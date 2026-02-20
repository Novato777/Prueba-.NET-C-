using Microsoft.EntityFrameworkCore;
using PruebaTecnica.API.Data;
using PruebaTecnica.API.Models;
using PruebaTecnica.API.Services;
using Xunit;



namespace PruebaTecnica.Tests
{
    public class ProductoServiceTests
    {
        private ApplicationDbContext ObtenerDbContextEnMemoria()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
                .Options;

            return new ApplicationDbContext(options);
        }

        [Fact]
        public async Task CrearProducto_DeberiaGuardarCorrectamente()
        {
            // Arrange
            var context = ObtenerDbContextEnMemoria();
            var service = new ProductoService(context);

            var producto = new Producto
            {
                Nombre = "Producto Test",
                Descripcion = "Descripción Test",
                Precio = 100,
                Estado = true
            };

            // Act
            var resultado = await service.Crear(producto);

            // Assert
            Assert.NotNull(resultado);
            Assert.Equal("Producto Test", resultado.Nombre);
            Assert.Equal(1, context.Productos.Count());
        }
    }
}
