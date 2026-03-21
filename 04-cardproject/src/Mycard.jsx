import { Cardimg } from "./components/cardImg";

const personData = [
  {
    photo:
      "https://plus.unsplash.com/premium_photo-1678197937465-bdbc4ed95815?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyc29ufGVufDB8fDB8fHww",
    name: "Alex Scott",
    profession: "Software Developer",
    s1: "UI",
    s2: "UX",
    s3: "PHP",
    s4: "React",
    currentPlatform: "Microsoft",
    summary:
      "Alex Scott is a software developer, his age is 32, working at Microsoft.",
    salary: "$12/hr",
  },
  {
    photo:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVyc29ufGVufDB8fDB8fHww",
    name: "Priya Sharma",
    profession: "UI/UX Designer",
    s1: "UI",
    s2: "UX",
    s3: "Figma",
    s4: "Adobe XD",
    currentPlatform: "Google",
    summary:
      "Priya Sharma is a UI/UX designer, her age is 28, working at Google.",
    salary: "$15/hr",
  },
  {
    photo:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cGVyc29ufGVufDB8fDB8fHww",
    name: "John Doe",
    profession: "Backend Developer",
    s1: "PHP",
    s2: "Laravel",
    s3: "MySQL",
    s4: "API",
    currentPlatform: "Amazon",
    summary:
      "John Doe is a backend developer, his age is 35, working at Amazon.",
    salary: "$18/hr",
  },
  {
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    name: "Anjali Verma",
    profession: "Full Stack Developer",
    s1: "UI",
    s2: "PHP",
    s3: "Node.js",
    s4: "Angular",
    currentPlatform: "Infosys",
    summary:
      "Anjali Verma is a full stack developer, her age is 30, working at Infosys.",
    salary: "$20/hr",
  },
  {
    photo:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    name: "Rahul Mehta",
    profession: "Frontend Developer",
    skills: ["HTML", "CSS", "JavaScript", "Vue.js"],
    s1: "JS",
    s2: "HTML",
    s3: "CSS",
    s4: "Vue.js",
    currentPlatform: "TCS",
    summary:
      "Rahul Mehta is a frontend developer, his age is 27, working at TCS.",
    salary: "$14/hr",
  },
  {
    photo:
      "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    name: "Sneha Reddy",
    profession: "Mobile App Developer",
    
    s1: "Flutter",
    s2: "Dart",
    s3:"UI",
    s4:"Ux",
    currentPlatform: "Wipro",
    summary:
      "Sneha Reddy is a mobile app developer, her age is 29, working at Wipro.",
    salary: "$16/hr",
  },
  {
    photo:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    name: "David Lee",
    profession: "DevOps Engineer",
    s1: "AWS",
    s2: "Docker",
    s3: "Kubernetes",
    s4: "CI/CD",
    currentPlatform: "IBM",
    summary: "David Lee is a DevOps engineer, his age is 34, working at IBM.",
    salary: "$22/hr",
  },
  {
    photo:
      "https://plus.unsplash.com/premium_photo-1689551671541-31a345ce6ae0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDl8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    name: "Kavya Nair",
    profession: "Data Analyst",
    s1: "Pyhton",
    s2: "SQL",
    s3: "Power Bi",
    s4: "Excel",
    currentPlatform: "Accenture",
    summary:
      "Kavya Nair is a data analyst, her age is 26, working at Accenture.",
    salary: "$13/hr",
  },
];

export function Mycard(props) {
  return (
    <div className="parent">
      {personData.map((elem, idx) => {
        return (
          <div key={idx}>
            <Cardimg
              photo={elem.photo}
              name={elem.name}
              profession={elem.profession}
              s1={elem.s1}
              s2={elem.s2}
              s3={elem.s3}
              s4={elem.s4}
              current={elem.currentPlatform}
              summary={elem.summary}
              salary={elem.salary}
            />
          </div>
        );
      })}
    </div>
  );
}
