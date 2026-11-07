import express from "express";

const app = express();
const port = 3000;

const projects = [
    {
        title: "Personal Portfolio",
        description: ["A responsive portfolio website showcasing my projects and skills.",],  
        image: "/img/Screenshot_Personal_Portfoglio.png",
        technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        demo: "#",
        github: "#"
    },
    {
        title: "Weather App",
        description: [
            "Coming soon...",
            "A weather application displaying current conditions and forecasts.",
            "A simple weather application that displays current conditions and forecasts."
            ],
        image: "/img/Screenshot_Weather_App.png",
        technologies: ["HTML", "CSS", "JavaScript", "API"],
        demo: "#",
        github: "#"
    },
    {
        title: "Ticket Manager",
        description: [
            "Coming soon...",
            "An application for tracking and managing support tickets.",
            "Built with HTML, CSS, and JavaScript, using local storage for data persistence."
        ],
        image: "/img/Screenshot_ServiceNow.png",
        technologies: ["HTML", "CSS", "JavaScript"],
        demo: "#",
        github: "#"
    }
];

// Serve static files (CSS, images, JavaScript)
app.use(express.static("public"));

// Set EJS as the view engine
app.set("view engine", "ejs");

// Home route
app.get("/", (req, res) => {
    res.render("index", {
        projects: projects
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});