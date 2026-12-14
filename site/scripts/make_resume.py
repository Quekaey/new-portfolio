import sys
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor, Inches

NAVY = RGBColor(0x1F, 0x3A, 0x5F)
out = sys.argv[1]

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Inches(8.5), Inches(11)
for side in ("left_margin", "right_margin"):
    setattr(sec, side, Inches(0.7))
sec.top_margin = sec.bottom_margin = Inches(0.5)

normal = doc.styles["Normal"]
normal.font.name = "Calibri"
normal.element.rPr.rFonts.set(qn("w:eastAsia"), "Calibri")
normal.font.size = Pt(10)
normal.paragraph_format.space_after = Pt(0)
normal.paragraph_format.line_spacing = 1.0

core = doc.core_properties
core.title = "Felix Udeine T. - Full-Stack Software Engineer"
core.author = "Felix Udeine T."


def para(text="", size=None, bold=False, italic=False, color=None, align=None, before=0, after=0):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(before)
    p.paragraph_format.space_after = Pt(after)
    if align:
        p.alignment = align
    if text:
        r = p.add_run(text)
        r.bold, r.italic = bold, italic
        if size:
            r.font.size = Pt(size)
        if color:
            r.font.color.rgb = color
    return p


def heading(text):
    p = para(text.upper(), size=11.5, bold=True, color=NAVY, before=8, after=3)
    pPr = p._p.get_or_add_pPr()
    bdr = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    for k, v in (("val", "single"), ("sz", "6"), ("space", "1"), ("color", "1F3A5F")):
        bottom.set(qn(f"w:{k}"), v)
    bdr.append(bottom)
    pPr.append(bdr)


def role(title, meta):
    para(title, size=11, bold=True, color=NAVY, before=6)
    para(meta, italic=True, after=2)


def bullet(text):
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_after = Pt(1)
    p.add_run(text)


def labeled(label, value):
    p = para(after=1)
    r = p.add_run(f"{label}: ")
    r.bold = True
    p.add_run(value)


C = WD_ALIGN_PARAGRAPH.CENTER
para("FELIX UDEINE T.", size=24, bold=True, color=NAVY, align=C)
para("FULL-STACK SOFTWARE ENGINEER", size=12, bold=True, align=C, before=2)
para("+1 (918) 843-5738  |  awesomefelixdev@gmail.com  |  github.com/Quekaey", align=C, before=3, after=4)

heading("Professional Summary")
para(
    "Full-Stack Software Engineer with 6+ years of experience delivering web and mobile applications across fintech, "
    "legal technology, enterprise software, and business automation. Skilled in React, TypeScript, Next.js, Node.js, "
    "Laravel, FastAPI, and PostgreSQL. Experienced in end-to-end development, third-party integrations, workflow "
    "automation, and production deployments, with a background in distributed team collaboration."
)

heading("Technical Skills")
for k, v in [
    ("Languages", "TypeScript, JavaScript, Python, PHP, SQL"),
    ("Frontend", "React, Next.js, Vue.js, Material UI, Tailwind CSS"),
    ("Backend", "Node.js, Express.js, Laravel, FastAPI, Django, Strapi"),
    ("Databases & Mobile", "PostgreSQL, MySQL, MongoDB; React Native, Expo, Firebase"),
    ("Cloud & DevOps", "AWS, Docker, GitHub Actions, Linux, Nginx, PM2, Render, Git, CI/CD"),
    ("Testing & Security", "Jest, Vitest, PHPUnit, JWT, OAuth, RBAC, Sanctum"),
    ("API & Integrations", "REST APIs, webhooks, Stripe, Paystack, Flutterwave, VTpass, Odoo 17"),
    ("AI & Automation", "Ollama, n8n, Chatwoot, LLM integration, workflow automation"),
]:
    labeled(k, v)

heading("Professional Experience")
roles = [
    ("Full-Stack Developer | Notairex", "2026 – Present | Remote (Texas, USA)", [
        "Engineer a remote online notarization and e-signature platform using React, Strapi, and PostgreSQL, supporting end-to-end digital notarization.",
        "Implement identity verification, live video sessions, document signing, appointment scheduling, and Stripe payment workflows.",
        "Build role-based dashboards tailored to customers, notaries, and administrators.",
    ]),
    ("Frontend Developer | SevnBytes Technologies", "2025 – 2026 | Remote contract, Abuja, Nigeria", [
        "Led React frontend delivery, translating designs into reusable, responsive components and integrating backend APIs.",
        "Improved usability and cross-browser compatibility through iterative testing, code reviews, and performance optimization.",
    ]),
    ("Web Developer | Nocsys Cloud", "2024 | Project engagement, Izmir, Turkey", [
        "Developed Node.js/Express APIs, MongoDB models, AWS Lambda processing, analytics visualizations, and CI/CD workflows for an IoT energy management platform.",
        "Improved data-processing speed by 50% through serverless architecture and efficient API design.",
    ]),
    ("Web Developer | Reaco Business Consults", "2023 | Contract / project-based, Abuja, Nigeria", [
        "Translated client requirements into responsive web applications, maintained consistent visual systems, and resolved production issues through quality assurance.",
    ]),
    ("Software / Applications Developer | Layer3 Limited", "2022 – 2025 | Abuja, Nigeria", [
        "Developed internal and customer-facing applications for payments, enterprise integrations, and operational automation.",
        "Built a corporate platform with Next.js 14, FastAPI, and MongoDB, integrating SEO, analytics, automated sitemaps, and Ubuntu/Nginx deployment.",
        "Engineered FastAPI middleware for Odoo 17 e-invoicing across nine FIRS API endpoints, including authentication, webhooks, retries, invoice status tracking, and IRN updates.",
        "Delivered Laravel integrations for ISP customer services and payments; contributed to platform planning, stakeholder coordination, and junior developer mentoring.",
    ]),
    ("Software Developer | Brandz Digital", "2020 – 2022 | Abuja, Nigeria", [
        "Delivered Django and React applications that improved user engagement by 30% and automated deployment workflows that reduced time to market by 25%.",
    ]),
]
for t, m, bs in roles:
    role(t, m)
    for b in bs:
        bullet(b)

heading("Selected Projects")
role("Transport Booking Platform | Client project", "Laravel, React, React Native")
bullet("Built a multi-platform booking system with seat selection, QR validation, wallets, payments, mobile workflows, and administrative reporting.")
role("Layer3Pay v2 | Layer3", "Laravel, React, Next.js")
bullet("Contributed to a payment and bill services platform with VTpass and Flutterwave integrations, transactional email, server-side analytics, and production infrastructure.")

heading("Honors & Awards")
para("CEO’s Award for Excellence | Layer3 Limited | 2024", after=1)
para("Silent Hero Award | Layer3 Limited | 2025")

heading("Additional Experience")
for line in [
    "Webflow / WordPress Developer & UI/UX Designer | Gabadigital | 2024",
    "Web Developer / IT Support Officer | Reumssky Business World | 2022 – 2023",
    "Full-Stack Developer | Locus Connect | 2022",
    "Full-Stack Developer | Learnxplore | 2021 – 2022",
    "Earlier web development and IT support roles | 2018 – 2020",
]:
    para(line, after=1)

heading("Education")
para("Bachelor of Science (BSc) Computer Science | Hill City University Benin", bold=True)
para("2017 – 2020 | Benin Republic | Upper Second Class Honours")

doc.save(out)
print("saved", out)
