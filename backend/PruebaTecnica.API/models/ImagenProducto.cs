using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PruebaTecnica.API.Models
{
    public class ImagenProducto
    {
        public int Id { get; set; }

        [Required]
        public string Url { get; set; } = string.Empty;

        // Relación con Producto
        public int ProductoId { get; set; }

        [ForeignKey("ProductoId")]
        public Producto? Producto { get; set; }
    }
}
