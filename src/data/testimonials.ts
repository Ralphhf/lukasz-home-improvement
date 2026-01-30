export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "khl1981zvohcbl41zm5rl",
    author: "Sarah Johnson",
    role: "Property Manager",
    company: "",
    content:
      "Lukasz Home Improvement is the best plumbing company I've worked with. They are licensed, insured, and provide 24/7 emergency service. Their technicians are highly skilled and always arrive on time to quickly diagnose and fix any issues. Highly recommended!",
    rating: 5,
  },
  {
    id: "ybxzlperxmkjq92d5mkr9",
    author: "Michael Lee",
    role: "Homeowner",
    company: "",
    content:
      "I had a major leak that needed urgent attention. Lukasz Home Improvement responded quickly, identified the problem, and had it fixed in no time. Their technician was professional, courteous, and left my home spotless. I'm very impressed with their service and will use them again.",
    rating: 5,
  },
  {
    id: "bybewbvboagzxfowsh5q3k",
    author: "Emily Patel",
    role: "Business Owner",
    company: "",
    content:
      "As a business owner, I need reliable and efficient plumbing services. Lukasz Home Improvement has exceeded my expectations. They are always available for scheduled maintenance and quickly address any emergencies. I trust them to keep my commercial property running smoothly.",
    rating: 5,
  },
];
