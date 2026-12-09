using System;
using System.Collections.Generic;

namespace FlightN001.Models
{
    public class BoardingGate
    {
        public string Gate { get; set; } = "";
        public string Flight { get; set; } = "";
        public string Name { get; set; } = "";
        public string Code { get; set; } = "";
        public string Category { get; set; } = "";
        public string Status { get; set; } = "";
        public string Tone { get; set; } = "";
        public string Purpose { get; set; } = "";
        public string[] Highlights { get; set; } = Array.Empty<string>();
        public string[] Technologies { get; set; } = Array.Empty<string>();
        public string[] Screenshots { get; set; } = Array.Empty<string>();

        public static IReadOnlyList<BoardingGate> CreateDefault() => new BoardingGate[]
        {
            new BoardingGate {
                Gate="A01", Flight="WT001", Name="Whisktails POS System", Code="WTS",
                Category="POINT OF SALE", Status="COMPLETED", Tone="green",
                Purpose="A point-of-sale project exploring how software can support everyday sales operations.",
                Highlights=new[] { "Point-of-sale system", "Business-oriented application" },
                Screenshots=new[] { "~/assets/images/projects/whisktails-01.png", "~/assets/images/projects/whisktails-02.png" }
            },
            new BoardingGate {
                Gate="A02", Flight="LF002", Name="ACT Lost & Found", Code="ACT",
                Category="CAMPUS SYSTEM", Status="COMPLETED", Tone="blue",
                Purpose="A campus-oriented lost and found project focused on helping people reconnect with misplaced belongings.",
                Highlights=new[] { "Campus-focused solution", "Lost and found workflow" },
                Screenshots=new[] { "~/assets/images/projects/lostfound-01.png", "~/assets/images/projects/lostfound-02.png" }
            },
            new BoardingGate {
                Gate="A03", Flight="HM003", Name="Hangman Mini Game", Code="HGM",
                Category="MINI GAME", Status="COMPLETED", Tone="gold",
                Purpose="An interactive word-guessing game that explores game rules, user input and feedback.",
                Highlights=new[] { "Word guessing", "Interactive game logic" },
                Screenshots=new[] { "~/assets/images/projects/hangman-01.png", "~/assets/images/projects/hangman-02.png" }
            },
            new BoardingGate {
                Gate="A04", Flight="NK001", Name="FLIGHT N°001", Code="NKL",
                Category="INTERACTIVE PORTFOLIO", Status="IN TRANSIT", Tone="gold",
                Purpose="An aviation-inspired personal portfolio that turns identity, education, skills and projects into an interactive airport journey.",
                Highlights=new[] { "Animated flight path", "Interactive passport", "Mechanical departure board", "Baggage claim" },
                Technologies=new[] { "ASP.NET Core", "Razor Pages", "C#", "HTML", "CSS", "JavaScript" },
                Screenshots=new[] { "~/assets/images/projects/flight-01.png", "~/assets/images/projects/flight-02.png", "~/assets/images/projects/flight-03.png" }
            },
            new BoardingGate {
                Gate="A05", Flight="PQ005", Name="POSTQUEST", Code="PQT",
                Category="SOCIAL MOBILE APP", Status="IN TRANSIT", Tone="purple",
                Purpose="A cozy social application concept combining letters and quests, with the authentication interface currently being developed.",
                Highlights=new[] { "Login and registration interface", "Letter-inspired identity", "Quest concept" },
                Technologies=new[] { ".NET MAUI", "XAML", "C#", "MVVM" },
                Screenshots=new[] { "~/assets/images/projects/postquest-01.png", "~/assets/images/projects/postquest-02.png" }
            },
            new BoardingGate {
                Gate="A06", Flight="TBA", Name="Capstone — TBS", Code="TBS",
                Category="FUTURE PROJECT", Status="TO BE SCHEDULED", Tone="grey",
                Purpose="My next major academic project. The topic, scope and implementation are still to be decided. Boarding will open when the project is ready."
            }
        };
    }
}
