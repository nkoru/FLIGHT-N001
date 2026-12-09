FLIGHT N°001 / DESTINATION: NIKOL
Cleaned source project — final inspection copy

OPEN / BUILD
1. Extract the ZIP into a new folder. Keep the original project as a backup.
2. Open UBOD_PROFILE.CSHTML.slnx in Visual Studio 2026 with .NET 10 SDK installed.
3. Build > Rebuild Solution, then Ctrl+F5. Alternatively, from this solution folder:
   dotnet build UBOD_PROFILE.CSHTML.slnx
   dotnet run --project UBOD_PROFILE.CSHTML/UBOD_PROFILE.CSHTML.csproj
4. Test all nine checkpoints, including the ticket, passport, baggage, project boarding, stamps, lounge, planning chart, landing and directory.
5. Add your actual images and contact links; rebuild. Submit the source solution folder to Google Drive according to the instructor's instructions.

CHANGES
- Removed old, uncalled passport controller in terminal.js and legacy passport CSS, retaining immigration layout rules.
- Removed empty generated partial/layout PageModel stubs and unreferenced template Bootstrap/jQuery libraries.
- Added Razor ViewImports for tag helpers and optional local asset checks.
- Missing optional photos no longer render broken image elements; existing placeholders are preserved.
- Corrected welcome checkpoint target while retaining #journey for boarding-pass/skip navigation.
- Added a matching favicon and production /Error page; added bottom scroll clearance for the fixed directory.
- Kept all nine checkpoint layouts, project names, data and existing aircraft window photograph.
- Excluded .vs, bin, obj and per-user settings.

ASSETS (relative to project wwwroot/assets/images/)
portrait.jpg — passport
journey-2024.jpg, journey-2025.jpg, journey-2026.jpg — set PhotoPath in Models/FlightHistory.cs
projects/whisktails-01.png, whisktails-02.png
projects/lostfound-01.png, lostfound-02.png
projects/hangman-01.png, hangman-02.png
projects/flight-01.png, flight-02.png, flight-03.png
projects/postquest-01.png, postquest-02.png
achievements/deans-list-2024-2025.jpg and deans-list-2025-2026.jpg — set CertificatePath in Models/TravelStamp.cs
observation/airport-sunset.jpg, couple.jpg, music.jpg, design.jpg
cabin-outside.jpg — already present
Models/ArrivalHall.cs — optional public email, GitHub and LinkedIn URLs.
Models/BoardingGate.cs — actual technology stacks and project descriptions for completed projects.
Use only photos you have permission to share; confirm source/license for the outside-window photograph.

TEST STATUS
- All 10 custom JavaScript files passed node --check; all 10 custom CSS files parsed without top-level syntax errors.
- 21 referenced local CSS, JS and SVG files and nine partial paths exist; all nine checkpoint IDs match.
- Chromium fixture assembled from welcome, passport, navigation and arrival markup with placeholder sections for other checkpoints: boarding pass, passport pages, clearance, directory and return navigation worked at 1440 and 390px in reduced-motion mode, no horizontal overflow or JS runtime errors.
- Full Razor compilation and full-website browser inspection are NOT verified here (no .NET SDK available). The test fixture is not an ASP.NET runtime test.
- Google Fonts remain external; the website uses fallback fonts if unavailable.
