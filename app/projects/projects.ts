import { micdUpProjects } from "./college-sport-micd-up-volleyball/projects";
import { seniorPrems2026Projects } from "./college-sport-senior-premier-basketball-2026/projects";

export interface Project {
  name?: string;
  key?: string;
  round?: number;
  home?: string;
  away?: string;
  startDate?: string;
  endDate?: string;
  date?: string;
  tags?: string[];
  link?: string;
  file?: string;
} 

const formatDate = (date: Date) => {
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();
  return `${year}-${month}-${day}`;
}

export const calculateDates = (projects: Project[]) => {
  if (!projects || projects.length === 0) {
    return { startDate: null as string | null, endDate: null as string | null };
  }
  
  let minDate: string;
  let maxDate: string;

  if (projects[0].startDate) {
    minDate = projects[0].startDate;
    maxDate = projects[0].endDate;

    projects.forEach(p => {
      if (p.startDate < minDate) minDate = p.startDate;
      if (p.endDate > maxDate) maxDate = p.endDate;
    });
  } else if (projects[0].date) {
    minDate = projects[0].date;
    maxDate = projects[0].date;

    projects.forEach(p => {
      if (p.date < minDate) minDate = p.date;
      if (p.date > maxDate) maxDate = p.date;
    });
  }

  return { startDate: formatDate(new Date(minDate)), endDate: formatDate(new Date(maxDate)) };
}

export const projects: Project[] = [
  {
    "name": "UNIM8S Semester 2 2025",
    "key": "unim8s-semester-2-2025",
    "startDate": "2025-10-13",
    "endDate": "2025-10-17",
    "tags": ["photos", "basketball", "volleyball", "other"],
    "link": "/projects/unim8s-semester-2-2025"
  },
  {
    "name": "Roller Blacks Camps",
    "key": "roller-blacks",
    "startDate": "2026-03-22",
    "endDate": "2026-05-02",
    "tags": ["photos", "videos", "basketball"],
    "link": "/projects/roller-blacks"
  },
  {
    "name": "Senior Premier Szn 2026",
    "key": "college-sport-senior-premier-basketball-2026",
    "startDate": calculateDates(seniorPrems2026Projects).startDate,
    "endDate": calculateDates(seniorPrems2026Projects).endDate,
    "tags": ["photos", "graphics", "basketball"],
    "link": "/projects/college-sport-senior-premier-basketball-2026"
  },
  {
    "name": "UTSNZ 3x3 National Champs",
    "key": "utsnz-3x3-basketball-tertiary-national-championships-2026",
    "startDate": "2026-05-16",
    "endDate": "2026-05-17",
    "tags": ["photos", "basketball"],
    "link": "/projects/utsnz-3x3-basketball-tertiary-national-championships-2026"
  },
  {
    "name": "UNIM8S Semester 1 2026",
    "key": "unim8s-semester-1-2026",
    "startDate": "2026-05-20",
    "endDate": "2026-05-28",
    "tags": ["photos", "basketball", "volleyball", "other"],
    "link": "/projects/unim8s-semester-1-2026"
  },
  {
    "name": "Gilas Pilipinas vs Franklin Bulls",
    "key": "gilas-pilipinas-vs-franklin-bulls",
    "startDate": "2026-06-30",
    "tags": ["photos", "basketball"],
    "link": "https://photos.app.goo.gl/sXdLJ8B9Mn2v9LV68"
  },
  {
    "name": "U18s Nationals",
    "key": "18sNationals-471",
    "startDate": "2026-07-08",
    "endDate": "2026-07-11",
    "tags": ["photos", "basketball"],
    "link": "https://photos.app.goo.gl/8KjXGDimUFm8rVRE7"
  },
  {
    "name": "UNIM8S Semester 2 2026",
    "key": "unim8s-semester-2-2026",
    "startDate": "2026-09-30",
    "endDate": "2026-10-15",
    "tags": ["photos", "volleyball", "basketball", "other"],
    "link": "/projects/unim8s-semester-2-2026"
  },
  {
    "name": "SAS Slam 2026",
    "key": "sas-australasian-slam-2026",
    "startDate": "2026-10-24",
    "endDate": "2026-10-26",
    "tags": ["photos", "basketball"],
    "link": "/projects/sas-australasian-slam-2026"
  },
  {
    "name": "VNZ Club Champs",
    "key": "vnz-club-championships",
    "startDate": "2026-10-07",
    "endDate": "2026-10-10",
    "tags": ["photos", "volleyball"],
    "link": "/projects/vnz-club-championships"
  },
]
