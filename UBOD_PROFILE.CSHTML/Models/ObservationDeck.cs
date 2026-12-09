using System.Collections.Generic;

namespace FlightN001.Models
{
    public class ObservationDeck
    {
        public string Number { get; set; } = "";
        public string Symbol { get; set; } = "";
        public string Label { get; set; } = "";
        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
        public string Note { get; set; } = "";
        public string PhotoPath { get; set; } = "";

        public static IReadOnlyList<ObservationDeck> CreateDefault() => new ObservationDeck[]
        {
            new ObservationDeck
            {
                Number = "01",
                Symbol = "pillow",
                Label = "Pillow",
                Title = "Do not disturb.",
                Description = "Sleeping is one of my favorite ways to spend my free time. After a long day of school or working on projects, sometimes all I want is a good rest.",
                Note = "A little rest goes a long way.",
                PhotoPath = ""
            },
            new ObservationDeck
            {
                Number = "02",
                Symbol = "controller",
                Label = "Controller",
                Title = "One more game.",
                Description = "I love playing online games when I have time to unwind. It is one of the ways I take a break from school and coding.",
                Note = "Off duty, not offline.",
                PhotoPath = ""
            },
            new ObservationDeck
            {
                Number = "03",
                Symbol = "tablet",
                Label = "Tablet",
                Title = "Just one more episode.",
                Description = "I enjoy binge-watching whenever I get the chance. Sometimes a good series and some free time are all I need.",
                Note = "The next episode can wait. Or not.",
                PhotoPath = ""
            },
            new ObservationDeck
            {
                Number = "04",
                Symbol = "menu",
                Label = "Menu",
                Title = "Always room for sisig.",
                Description = "Sisig is one of my favorite foods. A good plate of it is a simple thing that can make my day better.",
                Note = "My order is practically decided.",
                PhotoPath = ""
            },
            new ObservationDeck
            {
                Number = "05",
                Symbol = "photo",
                Label = "Polaroid",
                Title = "My favorite company.",
                Description = "Spending time with my girlfriend is one of the things I enjoy most. The little moments together mean a lot to me.",
                Note = "Some moments are worth keeping.",
                PhotoPath = "~/assets/images/observation/couple.jpg"
            },
            new ObservationDeck
            {
                Number = "06",
                Symbol = "headphones",
                Label = "Headphones",
                Title = "On repeat.",
                Description = "Arctic Monkeys and The Weeknd are two of my favorite artists. Music is part of how I unwind and enjoy my downtime.",
                Note = "A soundtrack for the journey.",
                PhotoPath = "~/assets/images/observation/music.jpg"
            },
            new ObservationDeck
            {
                Number = "07",
                Symbol = "notebook",
                Label = "Sketchbook",
                Title = "Through my eyes.",
                Description = "Designing user interfaces is one of my favorite things to do. I enjoy exploring how layout, colors, typography and interaction can turn an idea into something people can experience.",
                Note = "Creativity meets functionality.",
                PhotoPath = "~/assets/images/observation/design.jpg"
            },
            new ObservationDeck
            {
                Number = "08",
                Symbol = "letter",
                Label = "Letter",
                Title = "The quiet things.",
                Description = "I like helping people who need it without expecting recognition or a reward. Knowing that I have been able to help someone is enough for me.",
                Note = "Kindness does not need an audience.",
                PhotoPath = ""
            },
        };
    }
}
