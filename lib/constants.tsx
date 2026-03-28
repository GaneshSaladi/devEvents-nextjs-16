export type EventItems = {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

export const events :EventItems[] = [
  {
    image: '/images/event1.png',
    title: 'React Summit 2026',
    slug: 'react-summit-2026',
    location: 'Amsterdam, Netherlands',
    date: 'June 12, 2026',
    time: '09:00 AM - 06:00 PM'
  },
  {
    image: '/images/event2.png',
    title: 'Google I/O Extended Vizag',
    slug: 'google-io-extended-vizag',
    location: 'Visakhapatnam, India',
    date: 'May 20, 2026',
    time: '10:00 AM - 04:00 PM'
  },
  {
    image: '/images/event3.png',
    title: 'JavaScript Developers Meetup',
    slug: 'js-developers-meetup',
    location: 'Hyderabad, India',
    date: 'April 15, 2026',
    time: '06:30 PM - 09:00 PM'
  },
  {
    image: '/images/event4.png',
    title: '24hr Full Stack Hackathon',
    slug: 'fullstack-hackathon-2026',
    location: 'Bangalore, India',
    date: 'July 5, 2026',
    time: '09:00 AM (Day 1) - 09:00 AM (Day 2)'
  },
  {
    image: '/images/event5.png',
    title: 'AWS Cloud Bootcamp',
    slug: 'aws-cloud-bootcamp',
    location: 'Online',
    date: 'August 10, 2026',
    time: '11:00 AM - 03:00 PM'
  },
  {
    image: '/images/event6.png',
    title: 'DevOps India Conference',
    slug: 'devops-india-2026',
    location: 'Pune, India',
    date: 'September 18, 2026',
    time: '09:30 AM - 05:30 PM'
  },
];