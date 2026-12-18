
const internships = [
    {
        id: 1,
        title: "Frontend Developer Intern",
        company: "TechNova Solutions",
        category: "Web Development",
        icon: "💻",
        duration: "3 Months",
        stipend: "₹8,000/month",
        location: "Remote",
        skills: "HTML, CSS, JavaScript",
        description: "Work with our development team to create responsive websites and interactive user interfaces. Learn modern frontend development practices."
    },
    {
        id: 2,
        title: "Data Science Intern",
        company: "DataMind Analytics",
        category: "Data Science",
        icon: "📊",
        duration: "6 Months",
        stipend: "₹12,000/month",
        location: "Hybrid",
        skills: "Python, SQL, Excel",
        description: "Analyze datasets, build reports and assist in developing data-driven solutions using Python and analytics tools."
    },
    {
        id: 3,
        title: "UI/UX Design Intern",
        company: "Creative Studio",
        category: "UI/UX Design",
        icon: "🎨",
        duration: "3 Months",
        stipend: "₹7,000/month",
        location: "Remote",
        skills: "Figma, Wireframing",
        description: "Help design attractive and user-friendly interfaces. Create wireframes, prototypes and visual designs."
    },
    {
        id: 4,
        title: "Python Developer Intern",
        company: "CodeCraft Technologies",
        category: "Python",
        icon: "🐍",
        duration: "4 Months",
        stipend: "₹10,000/month",
        location: "On-site",
        skills: "Python, Django, SQL",
        description: "Develop Python applications and work on backend development projects with an experienced team."
    },
    {
        id: 5,
        title: "Digital Marketing Intern",
        company: "GrowthX Media",
        category: "Marketing",
        icon: "📱",
        duration: "3 Months",
        stipend: "₹6,000/month",
        location: "Remote",
        skills: "SEO, Social Media",
        description: "Assist with social media campaigns, SEO strategies and online marketing activities."
    },
    {
        id: 6,
        title: "Full Stack Developer Intern",
        company: "WebWorks India",
        category: "Web Development",
        icon: "🌐",
        duration: "6 Months",
        stipend: "₹15,000/month",
        location: "Hybrid",
        skills: "HTML, CSS, JavaScript, Node.js",
        description: "Build full-stack web applications and gain experience in frontend and backend technologies."
    },
    {
        id: 7,
        title: "Machine Learning Intern",
        company: "AI Vision Labs",
        category: "Data Science",
        icon: "🤖",
        duration: "5 Months",
        stipend: "₹12,000/month",
        location: "Remote",
        skills: "Python, ML, Data Analysis",
        description: "Explore machine learning algorithms and help develop intelligent data-driven applications."
    },
    {
        id: 8,
        title: "Graphic Design Intern",
        company: "Pixel Creative",
        category: "UI/UX Design",
        icon: "🖌️",
        duration: "2 Months",
        stipend: "₹5,000/month",
        location: "On-site",
        skills: "Photoshop, Canva, Figma",
        description: "Create graphics, promotional designs and visual content for digital platforms."
    }
];

let applications = JSON.parse(
    localStorage.getItem("internApplications") || "[]"
);

const jobGrid = document.getElementById("jobGrid");
const applicationList = document.getElementById("applicationList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const modal = document.getElementById("jobModal");
const modalDetails = document.getElementById("modalDetails");

function displayInternships() {
    const search = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;

    const filtered = internships.filter(job => {
        const matchesSearch =
            job.title.toLowerCase().includes(search) ||
            job.company.toLowerCase().includes(search) ||
            job.category.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || job.category === category;

        return matchesSearch && matchesCategory;
    });

    jobGrid.innerHTML = "";

    if (filtered.length === 0) {
        jobGrid.innerHTML =
            `<div class="empty">No internships found. Try another search.</div>`;
        return;
    }

    filtered.forEach(job => {
        const alreadyApplied = applications.some(
            app => app.id === job.id
        );

        jobGrid.innerHTML += `
            <div class="job-card">
                <div class="company-icon">${job.icon}</div>
                <h3>${job.title}</h3>
                <p class="company">${job.company}</p>

                <div class="job-tags">
                    <span>${job.category}</span>
                    <span>${job.duration}</span>
                </div>

                <div class="job-info">
                    📍 ${job.location}<br>
                    💰 ${job.stipend}<br>
                    🛠️ ${job.skills}
                </div>

                <div class="card-actions">
                    <button class="details-btn"
                        onclick="showDetails(${job.id})">
                        View Details
                    </button>

                    <button class="apply-btn"
                        onclick="applyInternship(${job.id})"
                        ${alreadyApplied ? "disabled" : ""}>
                        ${alreadyApplied ? "Applied ✓" : "Apply Now"}
                    </button>
                </div>
            </div>
        `;
    });
}

function showDetails(id) {
    const job = internships.find(item => item.id === id);

    const alreadyApplied = applications.some(
        app => app.id === id
    );

    modalDetails.innerHTML = `
        <div class="company-icon">${job.icon}</div>
        <h2>${job.title}</h2>
        <p><strong>Company:</strong> ${job.company}</p>
        <p><strong>Category:</strong> ${job.category}</p>
        <p><strong>Duration:</strong> ${job.duration}</p>
        <p><strong>Stipend:</strong> ${job.stipend}</p>
        <p><strong>Location:</strong> ${job.location}</p>
        <p><strong>Required Skills:</strong> ${job.skills}</p>
        <p><strong>Description:</strong> ${job.description}</p>
        <p><strong>Eligibility:</strong> Students with basic knowledge of the required skills.</p>

        <button class="apply-btn"
            onclick="applyInternship(${job.id})"
            ${alreadyApplied ? "disabled" : ""}>
            ${alreadyApplied ? "Already Applied ✓" : "Apply for Internship"}
        </button>
    `;

    modal.style.display = "flex";
}

function applyInternship(id) {
    const job = internships.find(item => item.id === id);

    const alreadyApplied = applications.some(
        app => app.id === id
    );

    if (alreadyApplied) {
        alert("You have already applied for this internship!");
        return;
    }

    applications.push({
        id: job.id,
        title: job.title,
        company: job.company,
        date: new Date().toLocaleDateString(),
        status: "Pending"
    });

    saveApplications();

    alert("Application submitted successfully!");

    modal.style.display = "none";

    displayInternships();
    displayApplications();
    updateStats();
}

function displayApplications() {
    applicationList.innerHTML = "";

    if (applications.length === 0) {
        applicationList.innerHTML = `
            <div class="empty">
                <h3>No Applications Yet!</h3>
                <p>Explore internships and apply for your first opportunity.</p>
            </div>
        `;
        return;
    }

    applications.forEach(app => {
        applicationList.innerHTML += `
            <div class="application-card">
                <div>
                    <h3>${app.title}</h3>
                    <p>${app.company}</p>
                    <p>Applied on: ${app.date}</p>
                </div>

                <span class="status ${app.status}">
                    ${app.status}
                </span>
            </div>
        `;
    });
}

function updateStats() {
    document.getElementById("totalJobs").textContent =
        internships.length;

    document.getElementById("totalApplications").textContent =
        applications.length;

    document.getElementById("pendingApplications").textContent =
        applications.filter(app => app.status === "Pending").length;
}

function saveApplications() {
    localStorage.setItem(
        "internApplications",
        JSON.stringify(applications)
    );
}

searchInput.addEventListener("input", displayInternships);
categoryFilter.addEventListener("change", displayInternships);

document.getElementById("closeModal").addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

displayInternships();
displayApplications();
updateStats();
