using System.ComponentModel.DataAnnotations;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.AspNetCore.RateLimiting;

namespace UBOD_PROFILE.CSHTML.Pages.Operations;

[AllowAnonymous]
[EnableRateLimiting("operations-login")]
[ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
public class LoginModel(IConfiguration configuration) : PageModel
{
    [BindProperty, Required, StringLength(256)]
    public string Password { get; set; } = "";
    public bool Configured => configuration["Operations:Password"] is { Length: >= 12 and <= 256 };
    public IActionResult OnGet() => User.IsInRole("Operations") ? RedirectToPage("/Operations/Index") : Page();
    public async Task<IActionResult> OnPostAsync()
    {
        var secret = configuration["Operations:Password"];
        if (!Configured || !ModelState.IsValid || secret is null ||
            !CryptographicOperations.FixedTimeEquals(SHA256.HashData(Encoding.UTF8.GetBytes(secret)),
                SHA256.HashData(Encoding.UTF8.GetBytes(Password ?? ""))))
        {
            ModelState.Clear();
            Password = "";
            ModelState.AddModelError("", "Access denied. Check your staff password or configuration.");
            return Page();
        }
        var identity = new ClaimsIdentity(new[] { new Claim(ClaimTypes.Name, "Flight operations"), new Claim(ClaimTypes.Role, "Operations") }, CookieAuthenticationDefaults.AuthenticationScheme);
        await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, new ClaimsPrincipal(identity),
            new AuthenticationProperties { IsPersistent = false });
        return RedirectToPage("/Operations/Index");
    }
}
