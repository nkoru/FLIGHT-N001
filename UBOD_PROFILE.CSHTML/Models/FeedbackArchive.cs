using System.Text.Json;

namespace FlightN001.Models;

public sealed record PassengerPostcard(string Reference, string Name, int Rating, string Message, DateTimeOffset ReceivedAtUtc);
public sealed record FeedbackSnapshot(IReadOnlyList<PassengerPostcard> Records, int Skipped);

public static class FeedbackArchive
{
    // The public feedback writer MUST use this same gate.
    public static SemaphoreSlim Gate { get; } = new(1, 1);
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);
    public static string GetDirectory(string root)
    {
        var configured = Environment.GetEnvironmentVariable("Feedback__Directory");
        return Path.GetFullPath(string.IsNullOrWhiteSpace(configured) ? Path.Combine(root, "App_Data") : configured);
    }
    private static string GetPath(string root) => Path.Combine(GetDirectory(root), "passenger-feedback.jsonl");
    private static PassengerPostcard? Parse(string line)
    {
        try
        {
            var item = JsonSerializer.Deserialize<PassengerPostcard>(line, JsonOptions);
            return item is not null && !string.IsNullOrWhiteSpace(item.Reference) && item.Name is not null &&
                item.Message is not null && item.Rating is >= 1 and <= 5 ? item : null;
        }
        catch (JsonException) { return null; }
    }
    public static async Task<FeedbackSnapshot> ReadAsync(string root)
    {
        await Gate.WaitAsync();
        try
        {
            var path = GetPath(root);
            var records = new List<PassengerPostcard>();
            int skipped = 0;
            if (File.Exists(path))
                foreach (var line in await File.ReadAllLinesAsync(path))
                {
                    if (string.IsNullOrWhiteSpace(line)) continue;
                    var item = Parse(line);
                    if (item is null) skipped++; else records.Add(item);
                }
            return new(records, skipped);
        }
        finally { Gate.Release(); }
    }
    public static async Task<bool> DeleteAsync(string root, string reference)
    {
        await Gate.WaitAsync();
        string? temp = null;
        try
        {
            var path = GetPath(root);
            if (!File.Exists(path)) return false;
            var lines = await File.ReadAllLinesAsync(path);
            // Preserve unrecognized lines. Remove only the matching postcard.
            var keep = lines.Where(line => !string.Equals(Parse(line)?.Reference, reference, StringComparison.Ordinal)).ToArray();
            if (keep.Length == lines.Length) return false;
            temp = path + "." + Guid.NewGuid().ToString("N") + ".tmp";
            await File.WriteAllLinesAsync(temp, keep);
            File.Move(temp, path, overwrite: true);
            return true;
        }
        finally
        {
            try { if (temp is not null && File.Exists(temp)) File.Delete(temp); }
            finally { Gate.Release(); }
        }
    }
}
