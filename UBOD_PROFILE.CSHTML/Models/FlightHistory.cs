
using System.Collections.Generic;

namespace FlightN001.Models
{
    public class FlightHistory
    {
        public string Year { get; set; } = "";
        public string FlightNumber { get; set; } = "";
        public string Destination { get; set; } = "";
        public string Gate { get; set; } = "";
        public string Status { get; set; } = "";
        public string StatusTone { get; set; } = "";
        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
        public string PhotoCaption { get; set; } = "";
        public string? PhotoPath { get; set; }

        public static IReadOnlyList<FlightHistory> CreateDefault()
        {
            return new FlightHistory[]
            {
                new FlightHistory
                {
                    Year = "2024",
                    FlightNumber = "NK024",
                    Destination = "COLLEGE JOURNEY",
                    Gate = "A01",
                    Status = "ARRIVED",
                    StatusTone = "arrived",
                    Title = "Where it all began.",
                    Description =
                        "My journey into Information Technology began " +
                        "at Asian College of Technology. College opened " +
                        "new opportunities for me to explore technology, " +
                        "programming, and the possibilities of creating " +
                        "something from an idea.",

                    PhotoCaption = "The beginning of a new journey.",
                    PhotoPath = "~/assets/images/journey-2024.png"
                },

                new FlightHistory
                {
                    Year = "2025",
                    FlightNumber = "NK025",
                    Destination = "DISCOVERY",
                    Gate = "A02",
                    Status = "ARRIVED",
                    StatusTone = "arrived",
                    Title = "Finding my direction.",
                    Description =
                        "As I continued my studies, I became more " +
                        "interested in software development, databases, " +
                        "computer hardware, and interface design. " +
                        "I started discovering which areas of technology " +
                        "I genuinely enjoyed exploring.",

                    PhotoCaption = "A year of learning and discovery.",
                    PhotoPath = "~/assets/images/journey-2025.png"
                },

                new FlightHistory
                {
                    Year = "2026",
                    FlightNumber = "NK026",
                    Destination = "BUILDING IDEAS",
                    Gate = "A03",
                    Status = "IN TRANSIT",
                    StatusTone = "transit",
                    Title = "Turning ideas into reality.",
                    Description =
                        "I'm currently developing applications, " +
                        "exploring different technologies, and improving " +
                        "my programming skills through practical projects. " +
                        "Every project teaches me something new about " +
                        "design, development, and problem-solving.",

                    PhotoCaption = "Currently creating and exploring.",
                    PhotoPath = "~/assets/images/journey-2026.png"
                },

                new FlightHistory
                {
                    Year = "NEXT",
                    FlightNumber = "NK027",
                    Destination = "BEYOND COLLEGE",
                    Gate = "TBA",
                    Status = "UPCOMING",
                    StatusTone = "upcoming",
                    Title = "The next destination.",
                    Description =
                        "My journey is far from over. I hope to become " +
                        "a software developer who builds meaningful " +
                        "and useful applications while continuously " +
                        "learning and exploring new possibilities.",

                    PhotoCaption = "Destination yet to be discovered."
                }
            };
        }
    }
}
