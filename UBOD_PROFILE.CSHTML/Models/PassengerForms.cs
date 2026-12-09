using System.ComponentModel.DataAnnotations;

namespace FlightN001.Models;

// A blank name is allowed for visitors who prefer not to identify themselves.
public sealed class CheckInInput
{
    [StringLength(28, ErrorMessage = "Use no more than 28 characters for your name.")]
    public string? Name { get; set; }
}

public sealed class FeedbackInput
{
    [StringLength(28, ErrorMessage = "Use no more than 28 characters for your name.")]
    public string? Name { get; set; }

    [Required(ErrorMessage = "Please select a rating.")]
    [Range(1, 5, ErrorMessage = "Choose a rating from 1 to 5.")]
    public int? Rating { get; set; }

    [Required(ErrorMessage = "Please write a short postcard message.")]
    [StringLength(500, MinimumLength = 3, ErrorMessage = "Write between 3 and 500 characters.")]
    public string? Message { get; set; }
}
