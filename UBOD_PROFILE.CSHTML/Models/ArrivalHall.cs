using System.Collections.Generic;

namespace FlightN001.Models
{
    public class ArrivalHall
    {
        public string FullName { get; set; } = "Nikol Ubod";
        public string Email { get; set; } = "";
        public string GitHubUrl { get; set; } = "";
        public string LinkedInUrl { get; set; } = "";
        public string Farewell { get; set; } = "Thank you for taking the time to get to know me, the things I create, and the person I am becoming. Until our next flight.";

        public IReadOnlyList<ArrivalCheckpoint> Checkpoints { get; set; } = new ArrivalCheckpoint[]
        {
            new ArrivalCheckpoint("01", "welcome-terminal", "Welcome terminal"),
            new ArrivalCheckpoint("02", "immigration", "Personal passport"),
            new ArrivalCheckpoint("03", "flight-history", "Flight history"),
            new ArrivalCheckpoint("04", "baggage-claim", "Baggage claim"),
            new ArrivalCheckpoint("05", "boarding-gates", "Boarding gates"),
            new ArrivalCheckpoint("06", "travel-stamps", "Travel stamps"),
            new ArrivalCheckpoint("07", "observation-deck", "Layover lounge"),
            new ArrivalCheckpoint("08", "future-destinations", "Future destinations"),
            new ArrivalCheckpoint("09", "arrival-hall", "Arrival hall")
        };
    }

    public class ArrivalCheckpoint
    {
        public string Number { get; }
        public string SectionId { get; }
        public string Name { get; }
        public ArrivalCheckpoint(string number, string sectionId, string name)
        {
            Number = number;
            SectionId = sectionId;
            Name = name;
        }
    }
}
