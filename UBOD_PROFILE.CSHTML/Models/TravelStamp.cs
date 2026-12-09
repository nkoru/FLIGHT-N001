using System.Collections.Generic;

namespace FlightN001.Models
{
    public class TravelStamp
    {
        public string Code { get; set; } = "";
        public string Title { get; set; } = "";
        public string AcademicYear { get; set; } = "";
        public string Ink { get; set; } = "green";
        public string Description { get; set; } = "";
        public string? CertificatePath { get; set; }

        public static IReadOnlyList<TravelStamp> CreateDefault() => new[]
        {
            new TravelStamp
            {
                Code = "DL-001", Title = "Dean's List",
                AcademicYear = "2024–2025", Ink = "green",
                Description = "Dean's List recognition during academic year 2024–2025 at Asian College of Technology. A milestone in my Information Technology journey.",

                CertificatePath = "~/assets/images/achievements/deans-list-2024-2025.jpg"
            },
            new TravelStamp
            {
                Code = "DL-002", Title = "Dean's List",
                AcademicYear = "2025–2026", Ink = "red",
                Description = "Dean's List recognition during academic year 2025–2026 at Asian College of Technology. A reminder to keep learning and growing.",

                CertificatePath = "~/assets/images/achievements/deans-list-2025-2026.jpg"
            }
        };
    }
}
