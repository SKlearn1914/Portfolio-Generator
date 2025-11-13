// PROFILE IMAGE
const profilePicInput = document.getElementById('profilePic');
let profilePicURL = "https://source.unsplash.com/150x150/?portrait";
profilePicInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (file) {
        profilePicURL = URL.createObjectURL(file);
    }
});

// SKILLS
const skillInput = document.getElementById('skillInput');
const skillLevel = document.getElementById('skillLevel');
const addSkillBtn = document.getElementById('addSkillBtn');
let skills = [];

addSkillBtn.addEventListener('click', () => {
    const name = skillInput.value.trim();
    const level = skillLevel.value.trim();
    if (name && level) {
        skills.push({ name, level });
        skillInput.value = '';
        skillLevel.value = '';
    }
});

// EDUCATION
let education = [];
document.getElementById('addEduBtn').addEventListener('click', () => {
    const degree = document.getElementById('eduDegree').value.trim();
    const institution = document.getElementById('eduInstitution').value.trim();
    const year = document.getElementById('eduYear').value.trim();
    const desc = document.getElementById('eduDesc').value.trim();
    if (degree && institution) {
        education.push({ degree, institution, year, desc });
        document.getElementById('eduDegree').value = '';
        document.getElementById('eduInstitution').value = '';
        document.getElementById('eduYear').value = '';
        document.getElementById('eduDesc').value = '';
    }
});

// PROJECTS
let projects = [];
document.getElementById('addProjectBtn').addEventListener('click', () => {
    const title = document.getElementById('projectTitle').value.trim();
    const desc = document.getElementById('projectDesc').value.trim();
    const link = document.getElementById('projectLink').value.trim();
    const thumbnail = document.getElementById('projectThumbnail').files[0];
    let thumbURL = "";
    if (thumbnail) {
        thumbURL = URL.createObjectURL(thumbnail);
    }
    if (title && desc) {
        projects.push({ title, desc, link, thumbURL });
        document.getElementById('projectTitle').value = '';
        document.getElementById('projectDesc').value = '';
        document.getElementById('projectLink').value = '';
        document.getElementById('projectThumbnail').value = '';
    }
});

// GENERATE PORTFOLIO IN NEW TAB (A4 SIZE, TWO COLUMNS)
document.getElementById('generateBtn').addEventListener('click', () => {
    const fullName = document.getElementById('fullName').value || "Your Name";
    const objective = document.getElementById('objective').value || "Objective goes here...";
    const areaInterest = document.getElementById('areaInterest').value || "";
    const hobbies = document.getElementById('hobbies').value || "";
    const languages = document.getElementById('languages').value || "";
    const references = document.getElementById('references').value || "";

    let skillHTML = skills.map(s => `<div class="skill-meter"><label>${s.name}</label><meter min="0" max="100" value="${s.level}"></meter></div>`).join('');
    let eduHTML = education.map(e => `<div class="education-card">${e.degree} - ${e.institution} (${e.year})<br>${e.desc}</div>`).join('');
    let projHTML = projects.map(p => `<div class="project-card">${p.thumbURL ? `<img src="${p.thumbURL}">` : ''}<strong>${p.title}</strong><p>${p.desc}</p>${p.link ? `<a href="${p.link}" target="_blank">View</a>` : ''}</div>`).join('');

    const newWin = window.open("", "_blank");
    newWin.document.write(`
    <html>
    <head>
    <title>${fullName} - Portfolio</title>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
    <style>
    /* A4 SIZE SETUP */
    body {
        font-family:'Roboto',sans-serif;
        background:#fff;
        color:#333;
        width:210mm;
        height:297mm;
        margin:0 auto;
        padding:15mm;
        overflow:hidden;
        display:flex;
        flex-direction:row;
        gap:20px;
    }

    .column {
        flex:1;
        overflow:hidden;
        display:flex;
        flex-direction:column;
        gap:10px;
    }

    .profile-header{text-align:center;margin-bottom:10px;}
    .profile-header img{width:120px;height:120px;border-radius:50%;object-fit:cover;border:3px solid #0078D4;margin-bottom:0.5rem;}
    .profile-header h1{color:#0078D4;margin-bottom:0.2rem;font-size:1.6rem;}
    .profile-header p{font-style:italic;color:#555;margin-bottom:5px;font-size:0.9rem;}

    h3{color:#0078D4;margin-top:5px;margin-bottom:3px;font-size:1rem;}
    p, label, .education-card, .project-card{font-size:0.85rem;}

    .skill-meter{margin-bottom:5px;}
    .skill-meter label{font-weight:bold;display:block;margin-bottom:0.2rem;}
    .skill-meter meter{width:100%;height:15px;border-radius:8px;}

    .education-card,.project-card{background:#e0f7ff;padding:5px;border-radius:8px;margin-bottom:5px;transition:0.2s;}
    .education-card:hover,.project-card:hover{background:#b0e0ff;transform:translateY(-1px);}
    .project-card img{width:100%;max-height:100px;object-fit:cover;border-radius:8px;margin-bottom:3px;}

    .btn{padding:6px 12px;background:linear-gradient(90deg,#0078D4,#00bfff);color:#fff;border:none;border-radius:6px;margin:5px 0;cursor:pointer;font-weight:bold;font-size:0.9rem;}
    .btn:hover{transform:scale(1.05);background:linear-gradient(90deg,#005ea2,#0099cc);}

    </style>
    </head>
    <body>
        <div class="column">
            <div class="profile-header">
                <img src="${profilePicURL}">
                <h1>${fullName}</h1>
                <p>${objective}</p>
            </div>

            <h3>Skills</h3>
            ${skillHTML}

            <h3>Education</h3>
            ${eduHTML}

            <h3>Area of Interest</h3>
            <p>${areaInterest}</p>

            <h3>Hobbies</h3>
            <p>${hobbies}</p>
        </div>

        <div class="column">
            <h3>Projects</h3>
            ${projHTML}

            <h3>Languages</h3>
            <p>${languages}</p>

            <h3>References</h3>
            <p>${references}</p>

            <button class="btn" onclick="window.print()">Print / Save as PDF</button>
        </div>
    </body>
    </html>
    `);
});
