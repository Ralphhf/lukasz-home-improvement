export interface PortfolioImage {
  id: string;
  url: string;
  alt: string;
  caption: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  images: PortfolioImage[];
}

export const portfolio: PortfolioProject[] = [
  {
    id: "1kvlcsbhxyyqfz1yzbn99",
    title: "Showcase",
    description: "",
    images: [
      {
        id: "i9c0xzhjmqkqpflp1h5n",
        url: "/images/portfolio-1.jpg",
        alt: "a machine with pipes",
        caption: "Photo by mehmet bicakci",
      },
      {
        id: "ilar7w8zvgb3rkkj9w6uor",
        url: "/images/portfolio-2.jpg",
        alt: "two brown faucets",
        caption: "Photo by Dave Phillips",
      },
      {
        id: "elx1fmlfmtttvchygl5n",
        url: "/images/portfolio-3.jpg",
        alt: "a close up of a water faucet attached to a wall",
        caption: "Photo by Erik Mclean",
      },
      {
        id: "cdesg0sc2bnhng0nzl05kc",
        url: "/images/portfolio-4.jpg",
        alt: "red and gray hydrant gate valve",
        caption: "Photo by Kevin Butz",
      },
      {
        id: "sg8zjafaqpc8b4toch75m",
        url: "/images/portfolio-5.jpg",
        alt: "a toilet in a bathroom",
        caption: "Photo by Point3D Commercial Imaging Ltd.",
      },
      {
        id: "liie5lqpelcvv15rcxheyi",
        url: "/images/portfolio-6.jpg",
        alt: "urinal and metal handle bars",
        caption: "Photo by Ian Kirkland",
      },
      {
        id: "xhzfmahg8mc3c97oav7awg",
        url: "/images/portfolio-7.jpg",
        alt: "a sink with a faucet",
        caption: "Photo by Henry Kobutra",
      },
      {
        id: "5s63ac5g5but11tu0yzhpc",
        url: "/images/portfolio-8.jpg",
        alt: "red and white metal pipe",
        caption: "Photo by Thanh Serious",
      },
      {
        id: "th6g5kj918s3vbp1bjndt2",
        url: "/images/portfolio-9.jpg",
        alt: "a machine with pipes",
        caption: "Photo by mehmet bicakci",
      },
    ],
  },
];
