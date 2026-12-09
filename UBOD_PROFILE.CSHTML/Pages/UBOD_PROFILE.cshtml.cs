using System.Text.Json;
using FlightN001.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace UBOD_PROFILE.CSHTML.Pages;

public class UBOD_PROFILEModel : PageModel
{
    private readonly IWebHostEnvironment _environment;
    private readonly ILogger<UBOD_PROFILEModel> _logger;

    public UBOD_PROFILEModel(IWebHostEnvironment environment, ILogger<UBOD_PROFILEModel> logger)
    {
        _environment = environment;
        _logger = logger;
    }

    public PersonalPassport Passport { get; private set; } = new();
    public IReadOnlyList<FlightHistory> FlightHistory { get; private set; } = Array.Empty<FlightHistory>();
    public IReadOnlyList<BaggageClaim> BaggageClaim { get; private set; } = Array.Empty<BaggageClaim>();
    public IReadOnlyList<BoardingGate> BoardingGates { get; private set; } = Array.Empty<BoardingGate>();
    public IReadOnlyList<TravelStamp> TravelStamps { get; private set; } = Array.Empty<TravelStamp>();
    public IReadOnlyList<ObservationDeck> ObservationDeck { get; private set; } = Array.Empty<ObservationDeck>();
    public IReadOnlyList<FutureDestination> FutureDestinations { get; private set; } = Array.Empty<FutureDestination>();
    public ArrivalHall ArrivalHall { get; private set; } = new();

    // Model binding copies posted CheckIn.Name into this property.
    [BindProperty]
    public CheckInInput CheckIn { get; set; } = new();

    // GET / — prepare the data before Razor renders the portfolio.
    public void OnGet()
    {
        Passport = new PersonalPassport();
        FlightHistory = FlightN001.Models.FlightHistory.CreateDefault();
        BaggageClaim = FlightN001.Models.BaggageClaim.CreateDefault();
        BoardingGates = BoardingGate.CreateDefault();
        TravelStamps = TravelStamp.CreateDefault();
        ObservationDeck = FlightN001.Models.ObservationDeck.CreateDefault();
        FutureDestinations = FutureDestination.CreateDefault();
        ArrivalHall = new ArrivalHall();
    }

    // POST /?handler=CheckIn — validate the form without reloading the page.
    public IActionResult OnPostCheckIn()
    {
        if (!ModelState.IsValid)
            return ValidationFailure();

        var name = CheckIn?.Name?.Trim();
        if (string.IsNullOrWhiteSpace(name))
            name = "Curious Traveler";
        if (name.Any(char.IsControl))
            return Reply(400, new { ok = false, message = "Please use a name without control characters." });

        // This is a portfolio simulation, not real authentication or a reservation.
        return new JsonResult(new { ok = true, name, message = "BOARDING PASS VERIFIED" });
    }

    // The Feedback prefix isolates this form's input from CheckIn.
    // POST /?handler=Feedback — bind, validate and save a private postcard.
    public async Task<IActionResult> OnPostFeedbackAsync([Bind(Prefix = "Feedback")] FeedbackInput feedback)
    {
        if (!ModelState.IsValid)
            return ValidationFailure();

        if (feedback.Rating is not (>= 1 and <= 5))
            return Reply(400, new { ok = false, message = "Please choose a rating from 1 to 5." });

        var message = feedback.Message?.Trim() ?? "";
        if (message.Length < 3)
            return Reply(400, new { ok = false, message = "Write at least three meaningful characters." });

        var name = string.IsNullOrWhiteSpace(feedback.Name) ? "Anonymous traveler" : feedback.Name.Trim();
        if (name.Any(char.IsControl))
            return Reply(400, new { ok = false, message = "Please use a name without control characters." });

        var reference = "N001-" + Guid.NewGuid().ToString("N")[..10].ToUpperInvariant();
        var record = new
        {
            reference,
            name,
            rating = feedback.Rating!.Value,
            message,
            receivedAtUtc = DateTimeOffset.UtcNow
        };

        // Outside wwwroot: never served as a public static asset.
        await FeedbackArchive.Gate.WaitAsync();
        try
        {
            var folder = FeedbackArchive.GetDirectory(_environment.ContentRootPath);
            Directory.CreateDirectory(folder);
            var path = Path.Combine(folder, "passenger-feedback.jsonl");
            await System.IO.File.AppendAllTextAsync(path, JsonSerializer.Serialize(record) + Environment.NewLine);
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            _logger.LogError(ex, "Could not save passenger feedback.");
            return Reply(500, new { ok = false, message = "The postcard could not be saved. Please try again." });
        }
        finally
        {
            FeedbackArchive.Gate.Release();
        }

        return new JsonResult(new { ok = true, reference, name, message = "Your postcard has reached the destination. Thank you!" });
    }

    private IActionResult ValidationFailure()
    {
        var errors = ModelState.Values.SelectMany(value => value.Errors)
            .Select(error => string.IsNullOrWhiteSpace(error.ErrorMessage) ? "Please check the submitted fields." : error.ErrorMessage)
            .Distinct().ToArray();
        return Reply(400, new { ok = false, message = string.Join(" ", errors) });
    }

    private static JsonResult Reply(int status, object data) => new(data) { StatusCode = status };
}
