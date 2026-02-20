using System.Net;
using System.Text.Json;

namespace PruebaTecnica.API.Middleware
{
    public class ExceptionMiddleware
    {
        private readonly RequestDelegate _next;

        public ExceptionMiddleware(RequestDelegate next)
        {
            _next = next;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            try
            {
                await _next(context);
            }
            catch (Exception ex)
            {
                await ManejarExcepcionAsync(context, ex);
            }
        }

        private static Task ManejarExcepcionAsync(HttpContext context, Exception ex)
        {
            context.Response.ContentType = "application/json";
            context.Response.StatusCode = (int)HttpStatusCode.InternalServerError;

            var respuesta = new
            {
                statusCode = context.Response.StatusCode,
                message = "Ocurrió un error interno en el servidor.",
                detalle = ex.Message
            };

            var json = JsonSerializer.Serialize(respuesta);

            return context.Response.WriteAsync(json);
        }
    }
}
