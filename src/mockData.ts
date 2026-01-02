export interface Employee {
  id: number;
  name: string; // New Column
  rrn_number: string;
  status: string;
  location: string;
  workday: string;
  birth: string;
  work_hours: number;
  [key: string]: string | number; // Allow for dynamic columns 9 through 70
}

export const generateLargeDataset = (count: number): Employee[] => {
  const locations = ["Berlin", "London", "Mumbai", "New York", "Tokyo"];
  const statuses = ["Active", "Inactive", "On Leave"];
  const names = [
    "James Smith",
    "Maria Garcia",
    "Robert Chen",
    "Emma Wilson",
    "Liam Johnson",
  ];

  return Array.from({ length: count }, (_, i) => {
    const birthDate = new Date(
      new Date(1970, 0, 1).getTime() + Math.random() * 1000000000000
    );
    const hoursWorked = (Math.floor(Math.random() * 17) + 2) / 2;

    const baseRecord: Employee = {
      id: i + 1,
      name: names[i % names.length], // Repeating names
      rrn_number: `RRN-${100000 + i}`,
      status: statuses[i % statuses.length],
      location: locations[i % locations.length],
      workday: "Mon-Fri",
      birth: birthDate.toLocaleDateString("en-GB"),
      work_hours: hoursWorked,
    };

    // Fill remaining columns to reach 40
    for (let j = 9; j <= 40; j++) {
      baseRecord[`col_${j}`] = `Data ${j}-${i}`;
    }

    return baseRecord;
  });
};
