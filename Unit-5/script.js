fetch("student.json")
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Could not load student.json");
        }
        return response.json();
    })
    .then(function (data) {
        document.getElementById("student-name").textContent = data.name;
        document.getElementById("student-tagline").textContent =
            data.program + " | ERP No: " + data.erpNo;
        document.getElementById("about-text").textContent = data.about;

        const eduList = document.getElementById("education-list");
        eduList.innerHTML = "";
        data.education.forEach(function (item) {
            const li = document.createElement("li");
            li.innerHTML = "<strong>" + item.degree + "</strong> – " + item.institution + " (" + item.year + ")";
            eduList.appendChild(li);
        });

        const skillsList = document.getElementById("skills-list");
        skillsList.innerHTML = "";
        data.skills.forEach(function (skill) {
            const span = document.createElement("span");
            span.textContent = skill;
            skillsList.appendChild(span);
        });

        document.getElementById("contact-erp").textContent = data.erpNo;
        document.getElementById("contact-email").textContent = data.contact.email;
        const ghLink = document.getElementById("contact-github");
        ghLink.href = data.contact.githubUrl;
        ghLink.textContent = data.contact.githubHandle;
        document.getElementById("contact-location").textContent = data.contact.location;
    })
    .catch(function (error) {
        console.error(error);
        document.getElementById("about-text").textContent =
            "I am a first-year B.Tech CSE (AI & ML) student at Rungta International Skills University, Bhilai (ERP No: RU-26-01544).";
    });