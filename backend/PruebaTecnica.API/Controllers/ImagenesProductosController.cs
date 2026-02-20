using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PruebaTecnica.API.Data;
using PruebaTecnica.API.Models;

namespace PruebaTecnica.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ImagenesProductosController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IWebHostEnvironment _environment;

        public ImagenesProductosController(ApplicationDbContext context, IWebHostEnvironment environment)
        {
            _context = context;
            _environment = environment;
        }

        // GET: api/ImagenesProductos
        // Sirve para LISTAR todas las imágenes registradas en la base de datos.
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ImagenProducto>>> GetImagenes()
        {
            return await _context.ImagenesProductos
                .Include(i => i.Producto)
                .ToListAsync();
        }

        [HttpPost("upload")]
        public async Task<ActionResult<object>> UploadImagen(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No se ha seleccionado ningún archivo.");

            // Asegurar que existe la carpeta
            string uploadsFolder = Path.Combine(_environment.WebRootPath, "images");
            if (!Directory.Exists(uploadsFolder))
                Directory.CreateDirectory(uploadsFolder);

            // Generar nombre único para evitar colisiones
            string uniqueFileName = Guid.NewGuid().ToString() + "_" + file.FileName;
            string filePath = Path.Combine(uploadsFolder, uniqueFileName);

            // Guardar archivo en disco
            using (var fileStream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(fileStream);
            }

            // Retornar la URL relativa para que el frontend la use
            string imageUrl = $"/images/{uniqueFileName}";
            return Ok(new { url = imageUrl });
        }

        [HttpPost]
        public async Task<ActionResult<ImagenProducto>> PostImagen(ImagenProducto imagen)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            _context.ImagenesProductos.Add(imagen);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetImagenes), new { id = imagen.Id }, imagen);
        }

        // DELETE: api/ImagenesProductos/{id}
        // Sirve para ELIMINAR una imagen de la base de datos dado su ID.
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteImagen(int id)
        {
            var imagen = await _context.ImagenesProductos.FindAsync(id);

            if (imagen == null)
                return NotFound();

            _context.ImagenesProductos.Remove(imagen);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
