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
    ("SEO", "Technical & on-page SEO, XML sitemaps, site speed optimization, mobile responsiveness, analytics integration"),
]:
    labeled(k, v)

heading("Professional Experience")
roles = [
    ("Full-Stack Developer | Notairex", "2026 – Present | Remote (Texas, USA)", [
        "Engineering a remote online notarization (RON) and e-signature platform with React, Strapi, and PostgreSQL that takes clients from booking to a fully notarized document, entirely online.",
        "Built identity verification, live video notary sessions, document signing, appointment scheduling, and Stripe payments into one seamless workflow.",
        "Designed role-based dashboards for customers, notaries, and administrators, each showing exactly what that user needs to act on.",
    ]),
    ("Frontend Developer | SevnBytes Technologies", "2025 – 2026 | Remote contract, Abuja, Nigeria", [
        "Led frontend delivery in React, turning designs into a reusable, responsive component library wired to backend REST APIs.",
        "Raised usability and cross-browser reliability through iterative testing, code reviews, and focused performance optimization.",
        "Integrated REST APIs with consistent loading, error, and empty states, and handled authenticated routes and form validation across the app.",
        "Worked closely with designers and backend engineers in a remote team, estimating tasks, reviewing pull requests, and shipping features in regular releases.",
    ]),
    ("Web Developer | Nocsys Cloud", "2024 | Project engagement, Izmir, Turkey", [
        "Developed Node.js/Express APIs, MongoDB models, AWS Lambda processing, analytics visualizations, and CI/CD workflows for an IoT energy-management platform.",
        "Improved data-processing speed by 50% through a serverless architecture and efficient API design.",
        "Designed MongoDB schemas for device readings, sites, and users, and built aggregation queries that power the platform's consumption reports.",
        "Built interactive dashboards and charts that turn raw IoT energy data into clear usage trends for end users.",
        "Set up CI/CD pipelines for automated testing and deployment, and documented the APIs for the wider engineering team.",
    ]),
    ("Web Developer | Reaco Business Consults", "2023 | Remote contract, Abuja, Nigeria", [
        "Translated client requirements into responsive web applications, maintained consistent visual systems, and resolved production issues through rigorous QA.",
        "Built and maintained company and client websites, from page layouts and content structure to contact and enquiry forms.",
        "Improved site speed, on-page SEO, and mobile responsiveness across existing web properties.",
        "Managed hosting, domains, and routine updates, and handled post-launch fixes and content changes for clients.",
    ]),
    ("Software / Applications Developer | Layer3 Limited", "2022 – 2025 | Remote contract, Abuja, Nigeria", [
        "Developed internal and customer-facing applications for payments, enterprise integrations, and operational automation.",
        "Built a corporate platform with Next.js 14, FastAPI, and MongoDB, including SEO, analytics, automated sitemaps, and Ubuntu/Nginx deployment.",
        "Engineered FastAPI middleware for Odoo 17 e-invoicing across nine FIRS API endpoints, covering authentication, webhooks, retries, invoice status tracking, and IRN updates.",
        "Delivered Laravel integrations for ISP customer services and payments, and contributed to platform planning, stakeholder coordination, and mentoring junior developers.",
    ]),
    ("Software Developer | Brandz Digital", "2020 – 2022 | Remote contract, Abuja, Nigeria", [
        "Delivered Django and React applications that improved user engagement by 30%.",
        "Automated deployment workflows that reduced time to market by 25%.",
        "Built Django REST APIs, data models, and admin tooling behind client-facing React frontends.",
        "Turned client briefs and designs into responsive, accessible interfaces, working directly with stakeholders on scope and feedback.",
        "Maintained and extended live client projects, fixing bugs, adding features, and keeping dependencies up to date.",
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
