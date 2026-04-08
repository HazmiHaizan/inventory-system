using Microsoft.AspNetCore.Mvc;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using System.Text;

namespace backend.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{

    [HttpGet("test")]
public IActionResult Test()
{
    return Ok("Auth controller is working");
}

[HttpPost("login")]
public IActionResult Login([FromBody] LoginRequest req)
{
    if (req == null)
        return BadRequest("Request body is missing");

    if (req.Username != "admin" || req.Password != "1234")
        return Unauthorized();

    Console.WriteLine($"Username: {req?.Username}");
    Console.WriteLine($"Password: {req?.Password}");

    var token = GenerateToken(req.Username);
    return Ok(new { token });
}

    private string GenerateToken(string username)
    {
        var claims = new[] { new Claim(ClaimTypes.Name, username) };

        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes("12345678901234567890123456789012"));

        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            claims: claims,
            expires: DateTime.UtcNow.AddHours(2),
            signingCredentials: creds);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}

public record LoginRequest(string Username, string Password);