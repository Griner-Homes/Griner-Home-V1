export interface DMVLocation {
  name: string;
  city: string;
  state: "DC" | "MD" | "VA";
  zip: string;
}

export const dmvLocations: DMVLocation[] = [
  // Washington DC neighborhoods
  { name: "Capitol Hill", city: "Washington", state: "DC", zip: "20003" },
  { name: "Georgetown", city: "Washington", state: "DC", zip: "20007" },
  { name: "Logan Circle", city: "Washington", state: "DC", zip: "20005" },
  { name: "Dupont Circle", city: "Washington", state: "DC", zip: "20036" },
  { name: "Adams Morgan", city: "Washington", state: "DC", zip: "20009" },
  { name: "Columbia Heights", city: "Washington", state: "DC", zip: "20010" },
  { name: "Petworth", city: "Washington", state: "DC", zip: "20011" },
  { name: "H Street NE", city: "Washington", state: "DC", zip: "20002" },
  { name: "Navy Yard", city: "Washington", state: "DC", zip: "20003" },
  { name: "Mount Pleasant", city: "Washington", state: "DC", zip: "20010" },
  { name: "Shaw", city: "Washington", state: "DC", zip: "20001" },
  { name: "Foggy Bottom", city: "Washington", state: "DC", zip: "20037" },
  { name: "NoMa", city: "Washington", state: "DC", zip: "20002" },

  // Maryland
  { name: "Bethesda", city: "Bethesda", state: "MD", zip: "20814" },
  { name: "Chevy Chase", city: "Chevy Chase", state: "MD", zip: "20815" },
  { name: "Silver Spring", city: "Silver Spring", state: "MD", zip: "20910" },
  { name: "Takoma Park", city: "Takoma Park", state: "MD", zip: "20912" },
  { name: "Rockville", city: "Rockville", state: "MD", zip: "20850" },
  { name: "Potomac", city: "Potomac", state: "MD", zip: "20854" },
  { name: "Hyattsville", city: "Hyattsville", state: "MD", zip: "20781" },
  { name: "Annapolis", city: "Annapolis", state: "MD", zip: "21401" },
  { name: "College Park", city: "College Park", state: "MD", zip: "20740" },
  { name: "Gaithersburg", city: "Gaithersburg", state: "MD", zip: "20878" },

  // Northern Virginia
  { name: "Arlington", city: "Arlington", state: "VA", zip: "22201" },
  { name: "Alexandria (Old Town)", city: "Alexandria", state: "VA", zip: "22314" },
  { name: "Falls Church", city: "Falls Church", state: "VA", zip: "22043" },
  { name: "McLean", city: "McLean", state: "VA", zip: "22102" },
  { name: "Vienna", city: "Vienna", state: "VA", zip: "22180" },
  { name: "Reston", city: "Reston", state: "VA", zip: "20190" },
  { name: "Tysons", city: "Tysons", state: "VA", zip: "22102" },
  { name: "Herndon", city: "Herndon", state: "VA", zip: "20170" },
];

export function searchLocations(query: string, limit = 6): DMVLocation[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return dmvLocations
    .filter((loc) => {
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.city.toLowerCase().includes(q) ||
        loc.state.toLowerCase() === q ||
        loc.zip.startsWith(q)
      );
    })
    .slice(0, limit);
}
