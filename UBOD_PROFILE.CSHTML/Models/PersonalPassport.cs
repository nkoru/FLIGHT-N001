
using System;

namespace FlightN001.Models
{
    public class PersonalPassport
    {
        public string FullName { get; set; } = "Nikol Ubod";

        public string Origin { get; set; } = "Cebu, Philippines";

        public string Occupation { get; set; } =
            "Information Technology Student";

        public string School { get; set; } =
            "Asian College of Technology";

        public string PassportNumber { get; set; } = "NKL-0001";

        public string Status { get; set; } = "In Transit";

        public string? PhotoPath { get; set; } =
            "~/assets/images/portrait.png";

        public string Biography { get; set; } =
            "I'm an Information Technology student with a curiosity " +
            "for how technology works and how it can improve everyday life. " +
            "I enjoy turning ideas into applications, exploring new " +
            "technologies, and discovering the connection between " +
            "creativity and programming.";

        public string[] Interests { get; set; } =
        {
            "Software Development",
            "UI/UX Design",
            "Computer Hardware",
            "Database Systems",
            "Exploring Technology",
            "Creative Problem Solving"
        };
    }
}
