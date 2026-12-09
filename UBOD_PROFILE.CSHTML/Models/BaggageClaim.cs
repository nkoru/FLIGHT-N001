
using System.Collections.Generic;

namespace FlightN001.Models
{
    public class BaggageClaim
    {
        public string Tag { get; set; } = "";
        public string Category { get; set; } = "";
        public string Tone { get; set; } = "";
        public string Description { get; set; } = "";

        public string[] Skills { get; set; } =
            System.Array.Empty<string>();

        public static IReadOnlyList<BaggageClaim> CreateDefault()
        {
            return new BaggageClaim[]
            {
                new BaggageClaim
                {
                    Tag = "BAG 01",
                    Category = "Development",
                    Tone = "green",

                    Description =
                        "Turning ideas into functional applications " +
                        "while continuously improving my programming skills.",

                    Skills = new[]
                    {
                        "C#",
                        ".NET",
                        "ASP.NET Core",
                        "Razor Pages",
                        ".NET MAUI",
                        "HTML & CSS",
                        "JavaScript"
                    }
                },

                new BaggageClaim
                {
                    Tag = "BAG 02",
                    Category = "Databases",
                    Tone = "black",

                    Description =
                        "Exploring how information is structured, " +
                        "stored, retrieved, and managed within applications.",

                    Skills = new[]
                    {
                        "SQL",
                        "SQL Server",
                        "PostgreSQL",
                        "Database Design",
                        "Relational Databases",
                        "Data Modeling"
                    }
                },

                new BaggageClaim
                {
                    Tag = "BAG 03",
                    Category = "Creative Design",
                    Tone = "yellow",

                    Description =
                        "Combining creativity and functionality " +
                        "to create meaningful digital experiences.",

                    Skills = new[]
                    {
                        "UI/UX Design",
                        "Wireframing",
                        "Prototyping",
                        "Visual Design",
                        "Responsive Design"
                    }
                },

                new BaggageClaim
                {
                    Tag = "BAG 04",
                    Category = "Technical Toolbox",
                    Tone = "blue",

                    Description =
                        "The tools and technical knowledge that " +
                        "support my everyday development journey.",

                    Skills = new[]
                    {
                        "Visual Studio",
                        "VS Code",
                        "Git",
                        "GitHub",
                        "Computer Hardware",
                        "Troubleshooting"
                    }
                }
            };
        }
    }
}
