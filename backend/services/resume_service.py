
import re
from pypdf import PdfReader


KNOWN_SKILLS = [
    "Java", "Python", "C", "C++", "SQL",
    "HTML", "CSS", "JavaScript", "React",
    "Docker", "Kubernetes", "Jenkins",
    "Linux", "AWS", "Terraform", "Ansible",
    "Git", "GitHub", "Prometheus", "Grafana",
    "CI/CD", "MySQL", "Flask", "Machine Learning",
    "Data Structures and Algorithms", "OOP"
]

KNOWN_CERTIFICATIONS = [
    "Red Hat Certified Specialist in Containers",
    "Oracle Certified Professional",
    "Java SE 17 Developer"
]


def extract_resume(file_path):
    reader = PdfReader(file_path)

    pages = []
    for page in reader.pages:
        pages.append(page.extract_text() or "")

    resume_text = "\n".join(pages)
    normalized_text = resume_text.lower()

    skills = [
        skill for skill in KNOWN_SKILLS
        if skill.lower() in normalized_text
    ]

    certifications = [
        cert for cert in KNOWN_CERTIFICATIONS
        if cert.lower() in normalized_text
    ]

    projects = []
    for line in resume_text.splitlines():
        if any(word in line.lower() for word in [
            "project", "pipeline", "infrastructure",
            "monitoring", "deployment"
        ]):
            cleaned = line.strip()
            if len(cleaned) > 15:
                projects.append(cleaned)

    return {
        "file_name": file_path.split("/")[-1].split("\\")[-1],
        "skills": skills,
        "certifications": certifications,
        "projects": projects[:15],
        "resume_text": resume_text,
        "pages": len(reader.pages)
    }
