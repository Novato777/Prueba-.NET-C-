using System.ComponentModel.DataAnnotations;

namespace PruebaTecnica.API.Models
{
    public class Producto
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Nombre { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? Descripcion { get; set; }

        [Required]
        [Range(0.01, double.MaxValue, ErrorMessage = "El precio debe ser mayor a 0")]
        public decimal Precio { get; set; }

        public DateTime FechaCreacion { get; set; } = DateTime.UtcNow;

        public bool Estado { get; set; } = true;

        // Relación con ImagenProducto
        public ICollection<ImagenProducto> Imagenes { get; set; } = new List<ImagenProducto>();
        
    }
}
