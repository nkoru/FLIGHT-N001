using System.Globalization;
using System.Text;
using FlightN001.Models;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace UBOD_PROFILE.CSHTML.Pages.Operations;

[Authorize(Roles = "Operations")]
[ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
public class IndexModel(IWebHostEnvironment environment, ILogger<IndexModel> logger) : PageModel
{
    [BindProperty(SupportsGet = true)] public string? Search { get; set; }
    [BindProperty(SupportsGet = true)] public int? Rating { get; set; }
    [BindProperty(SupportsGet = true)] public string Sort { get; set; } = "latest";
    [BindProperty(SupportsGet = true)] public int P { get; set; } = 1;
    [TempData] public string? Notice { get; set; }
    public string? ReadError { get; private set; }
    public IReadOnlyList<PassengerPostcard> Records { get; private set; } = [];
    public IReadOnlyList<PassengerPostcard> Visible { get; private set; } = [];
    public int Skipped { get; private set; }
    public int Matching { get; private set; }
    public int Pages { get; private set; } = 1;
    public int Total => Records.Count;
    public double Average => Total == 0 ? 0 : Records.Average(r => r.Rating);
    public int Positive => Records.Count(r => r.Rating >= 4);
    public int CountAt(int rating) => Records.Count(r => r.Rating == rating);
    public int PercentAt(int rating) => Total == 0 ? 0 : (int)Math.Round(100.0 * CountAt(rating) / Total);
    public static string PhilippineTime(DateTimeOffset time) => time.ToOffset(TimeSpan.FromHours(8)).ToString("MMM d, yyyy · h:mm tt", CultureInfo.InvariantCulture);
    private IEnumerable<PassengerPostcard> Filter(IEnumerable<PassengerPostcard> source)
    {
        var term = Search?.Trim() ?? "";
        if (term.Length > 200) term = term[..200];
        if (term.Length > 0) source = source.Where(r => r.Name.Contains(term, StringComparison.OrdinalIgnoreCase) || r.Message.Contains(term, StringComparison.OrdinalIgnoreCase) || r.Reference.Contains(term, StringComparison.OrdinalIgnoreCase));
        if (Rating is >= 1 and <= 5) source = source.Where(r => r.Rating == Rating);
        return Sort switch
        {
            "oldest" => source.OrderBy(r => r.ReceivedAtUtc),
            "highest" => source.OrderByDescending(r => r.Rating).ThenByDescending(r => r.ReceivedAtUtc),
            "lowest" => source.OrderBy(r => r.Rating).ThenByDescending(r => r.ReceivedAtUtc),
            _ => source.OrderByDescending(r => r.ReceivedAtUtc)
        };
    }
    public async Task OnGetAsync()
    {
        try
        {
            var snapshot = await FeedbackArchive.ReadAsync(environment.ContentRootPath);
            Records = snapshot.Records; Skipped = snapshot.Skipped;
            var filtered = Filter(Records).ToArray();
            Matching = filtered.Length;
            Pages = Math.Max(1, (Matching + 11) / 12);
            P = Math.Clamp(P, 1, Pages);
            Visible = filtered.Skip((P - 1) * 12).Take(12).ToArray();
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        { logger.LogError(ex, "Feedback read failed"); ReadError = "The feedback archive could not be read. Check file permissions and try again."; }
    }
    public async Task<IActionResult> OnGetExportAsync()
    {
        try
        {
            var snapshot = await FeedbackArchive.ReadAsync(environment.ContentRootPath);
            var csv = new StringBuilder("Reference,Passenger,Rating,Message,Received UTC\r\n");
            foreach (var r in Filter(snapshot.Records))
                csv.AppendLine(string.Join(",", Csv(r.Reference), Csv(r.Name), r.Rating.ToString(CultureInfo.InvariantCulture), Csv(r.Message), Csv(r.ReceivedAtUtc.ToString("O"))));
            return File(Encoding.UTF8.GetPreamble().Concat(Encoding.UTF8.GetBytes(csv.ToString())).ToArray(), "text/csv; charset=utf-8", "N001-passenger-feedback.csv");
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        { logger.LogError(ex, "Feedback export failed"); return StatusCode(500, "The archive could not be exported."); }
    }
    private static string Csv(string value)
    {
        // Avoid spreadsheet formula injection in user-submitted text.
        var trimmed = value.TrimStart();
        if (trimmed.Length > 0 && "=+-@".Contains(trimmed[0]) || value.StartsWith('\t') || value.StartsWith('\r') || value.StartsWith('\n')) value = "'" + value;
        return "\"" + value.Replace("\"", "\"\"") + "\"";
    }
    public async Task<IActionResult> OnPostDeleteAsync(string reference, bool confirm)
    {
        if (!confirm || string.IsNullOrWhiteSpace(reference) || reference.Length > 80) { Notice = "Deletion was not confirmed."; return RedirectToPage(); }
        try { Notice = await FeedbackArchive.DeleteAsync(environment.ContentRootPath, reference) ? "Postcard permanently removed." : "Postcard was not found."; }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        { logger.LogError(ex, "Feedback deletion failed"); Notice = "Could not remove the postcard. Please try again."; }
        return RedirectToPage(new { Search, Rating, Sort, P });
    }
    public async Task<IActionResult> OnPostLogoutAsync()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        return RedirectToPage("/Operations/Login");
    }
}
