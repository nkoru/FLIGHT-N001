using System.Collections.Generic;

namespace FlightN001.Models
{
    public class FutureDestination
    {
        public string Code { get; set; } = "";
        public string Number { get; set; } = "";
        public string Type { get; set; } = "";
        public string Title { get; set; } = "";
        public string Destination { get; set; } = "";
        public string Status { get; set; } = "";
        public string Description { get; set; } = "";
        public string Note { get; set; } = "";
        public string[] Steps { get; set; } = System.Array.Empty<string>();

        public static IReadOnlyList<FutureDestination> CreateDefault() => new FutureDestination[]
        {
            new FutureDestination
            {
                Code = "DEG",
                Number = "01",
                Type = "SHORT-HAUL",
                Title = "Finish my BSIT degree.",
                Destination = "Graduate",
                Status = "IN PROGRESS",
                Description = "I want to finish my degree at Asian College of Technology with a stronger foundation in computing, not just a diploma. My goal is to understand what I build and be able to apply it outside the classroom.",
                Note = "Finish what I started.",
                Steps = new[] { "Complete my remaining coursework", "Strengthen my programming fundamentals", "Keep building practical projects" }
            },
            new FutureDestination
            {
                Code = "CAP",
                Number = "02",
                Type = "CONNECTING FLIGHT",
                Title = "Build a meaningful capstone.",
                Destination = "Capstone",
                Status = "TO BE PLANNED",
                Description = "I want our capstone to solve a real problem. I hope to help build a system that is useful, manageable for our team, and something we can explain and defend with confidence.",
                Note = "Useful first. Innovative where it matters.",
                Steps = new[] { "Identify a practical problem", "Plan a realistic scope with my team", "Develop, test and improve the system" }
            },
            new FutureDestination
            {
                Code = "DEV",
                Number = "03",
                Type = "LONG-HAUL",
                Title = "Become a software developer.",
                Destination = "Software development",
                Status = "FUTURE DESTINATION",
                Description = "I want to grow into a developer who can turn ideas into reliable applications. I enjoy both programming and interface design, and I hope to bring those interests together in the work I do.",
                Note = "Create things that make a difference.",
                Steps = new[] { "Build a stronger project portfolio", "Learn from real development experience", "Improve my coding, debugging and collaboration" }
            },
            new FutureDestination
            {
                Code = "NXT",
                Number = "04",
                Type = "OPEN DESTINATION",
                Title = "Keep exploring.",
                Destination = "New possibilities",
                Status = "OPEN ROUTE",
                Description = "I do not need to have every part of my future figured out. I want to keep exploring technology, design and new opportunities while staying curious and open to learning.",
                Note = "There is always another destination.",
                Steps = new[] { "Explore new tools and design approaches", "Stay open to different career opportunities", "Make time for learning and personal growth" }
            },
        };
    }
}
