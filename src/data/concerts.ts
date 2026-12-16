// Concert listings shown on the Home page.
//
// To add an upcoming concert: copy one entry in UPCOMING_CONCERTS, change the fields,
// and drop its photo in public/images/. When a concert has happened, move it to the
// top of PAST_CONCERTS as { date, lines }.
//
// Text conventions (to match the original layout):
//   "\n" inside a string = line break within the same paragraph.
//   ""  in `lines`        = an empty paragraph (blank line).

export type UpcomingConcert = {
  date: string;
  venue: string;
  city: string;
  ticketsUrl: string;
  image: string;
  /**
   * Which part of the photo stays in view when the card crops it (CSS object-position).
   * The phone crop is a short strip, so aim at the faces, e.g. "50% 30%". Default: centre.
   */
  imagePosition?: string;
};

export type PastConcert = {
  date: string;
  /** Paragraphs under the date. */
  lines: string[];
  /** Blank line before the date (one card on the live site has this). */
  blankBefore?: boolean;
};

export const UPCOMING_CONCERTS: UpcomingConcert[] = [
  {
    date: "January 15, 2027",
    venue: "The New School",
    city: "New York City, New York",
    ticketsUrl: "https://event.newschool.edu/fanoosensemble",
    image: "/images/concert-new-school.jpeg",
    imagePosition: "50% 30%",
  },
  {
    date: "January 18, 2027",
    venue: "DROM",
    city: "New York City, New York",
    ticketsUrl: "https://dromnyc.com/event/fanoos-ensemble-apap-showcase/",
    image: "/images/concert-drom.jpeg",
    imagePosition: "50% 60%",
  },
  {
    date: "April 3, 2027",
    venue: "Omaha Performing Arts\nTenaska Center | Mammel\nFoundation Hall",
    city: "Omaha, Nebraska",
    ticketsUrl: "https://www.ticketomaha.com/events/fanoos-ensemble-s5g2",
    image: "/images/concert-omaha.jpeg",
    imagePosition: "50% 25%",
  },
  {
    date: "May 16, 2027",
    venue: "Midwest Trust Centre |\nPolsky Theatre",
    city: "Overland Park, Kansas",
    ticketsUrl: "https://www.jccc.edu/midwest-trust-center/events/2026-2027/fanoos-ensemble.html",
    image: "/images/concert-midwest.jpeg",
    imagePosition: "50% 85%",
  },
];

// Newest first.
export const PAST_CONCERTS: PastConcert[] = [
  { date: "March 24, 2026", lines: ["Hintz Alumni Center | Center for the Performing Arts at Penn State", "Pennsylvania"] },
  { date: "March 19, 2026", lines: ["The Cedar Cultural Center\nMinneapolis, Minnesota"] },
  { date: "March 4, 2026", lines: ["Musical Instrument Museum", "Phoenix, Arizona"] },
  { date: "January 25, 2025", lines: ["The Tarkington | Allied Solutions Center for the Performing Arts", "Carmel, Indiana"] },
  { date: "January 11, 2025", lines: ["APAP Official Showcase", "Regent Parlor Room", "Hilton Hotel Midtown, New York"] },
  { date: "May 11, 2024", lines: ["City Of Northglenn", "Northglenn Recreation Center", "Northglenn, Colorado"] },
  { date: "March 13, 2024", lines: ["University Of Massachusetts", "Bowker Auditorium", "Amherst, Massachusetts"] },
  { date: "February 24, 2024", lines: ["ArtsWestchester", "White Plains, ", "New York"] },
  { date: "January 23, 2024", lines: ["Raymond F. Kravis Center for the Performing Arts", "West Palm Beach, Florida"] },
  { date: "July 14 - 16, 2023", lines: ["Montana Folk Festival", "Butte, ", "Montana"] },
  {
    date: "July 28 - 30, 2023",
    lines: ["Lowell Folk Festival", "Lowell, Massachusetts", "DUO PERFORMANCE: Ahmad Fanoos & Sohail Karimi", ""],
    blankBefore: true,
  },
  { date: "October 14, 2023", lines: ["Cleveland Public Theatre", "Cleveland, Ohio"] },
  { date: "May 20, 2023", lines: ["Patricia Reser Center for the Arts", "Beaverton, Oregon"] },
  { date: "May 19, 2023", lines: ["Kirkland Performance Center", "Seattle, Washington"] },
  { date: "January 15, 2023", lines: ["DROM", "APAP Conference Showcase, New York"] },
  { date: "January 12, 2023", lines: ["Middlebury College", "Middlebury, Vermont"] },
  { date: "January 5, 2023", lines: ["The Kennedy Center", "Washington, DC"] },
  { date: "September 27, 2022", lines: ["Global Roots Festival - Cedar Cultural Center", "Minneapolis, Minnesota"] },
  { date: "September 21 - 24, 2022", lines: ["Old Town School of Folk Music (OTSFM)", "Chicago, Illinois"] },
  { date: "September 19 & 20, 2022", lines: ["Grand Valley State University", "Grand Rapids, Michigan"] },
  { date: "September 18, 2022", lines: ["White Eagle Hall, New Jersey"] },
  { date: "September 17, 2022", lines: ["ARTFARM", "Middletown, Connecticut"] },
  { date: "September 16, 2022", lines: ["NYC Accordion Festival", "Bryant Park, New York"] },
  { date: "September 15, 2022", lines: ["Opus 40 / Bard College", "Saugerties, New York"] },
  { date: "July 30, 2022", lines: ["GlobalFest @ Lincoln Center Outdoors Summer Series, New York"] },
  { date: "May 18, 2022", lines: ["Musical Instrument Museum", "Phoenix, Arizona"] },
  { date: "May 14, 2022", lines: ["Debut Performance - The Atlantic", "Brooklyn, New York"] },
];
