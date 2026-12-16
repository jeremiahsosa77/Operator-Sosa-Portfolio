"""Generate public/resume/jeremiah-sosa.pdf after npm ci.

Requires Python 3.10+ and pip install reportlab fonttools brotli.
Run python scripts/resume.py from the repository root.
"""

from io import BytesIO
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as PDFTrueType
from reportlab.pdfgen.canvas import Canvas


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/resume/jeremiah-sosa.pdf"
GITHUB = "https://github.com/jeremiahsosa77"
LINKEDIN = "https://www.linkedin.com/in/jeremiah-sosa/"

# Keep unsupported employment dates, contact information and performance claims
# out of this printable copy. Role, organization, bullets, optional source link.
EXPERIENCE = [
    (
        "Software Engineering Intern",
        "Less2Close",
        [
            "Worked on a five-person team to build the startup’s software infrastructure and develop an AI model that matches homebuyers with real estate agents based on their housing preferences.",
        ],
        None,
    ),
    (
        "Undergraduate Researcher",
        "Conrad Blucher Institute",
        [
            "Helped coastal researchers forecast water temperatures in the Laguna Madre five days ahead to identify when cold fronts could put sea turtles at risk.",
            "Updated database writes in Semaphore to retain each model’s prediction for the same hour. Added tests for shared timestamps and charted hourly percentile bands in Flare to show how the forecasts differed.",
        ],
        ("Forecast dashboard", "https://sherlock-prod.tamucc.edu/flare/south-bird-island"),
    ),
    (
        "Software Engineering Fellow",
        "Headstarter AI",
        [
            "Built seven AI projects with teammates over seven weeks using Next.js, OpenAI and Pinecone. Competed in weekly hackathons with guidance from industry engineers.",
        ],
        None,
    ),
]

PROJECTS = [
    (
        "Playlist Agent",
        "Python, FastAPI, Next.js, Braintrust",
        [
            "Built an AI playlist generator that interviews listeners and checks suggestions against Spotify. Added four checks to block publication when tracks repeat, matches are weak or the playlist length is wrong.",
        ],
        ("Source code", GITHUB + "/playlist-agent"),
    ),
    (
        "Pitch Lab Athletics",
        "Next.js, Hono, Supabase, Stripe",
        [
            "Built a coaching prototype that checks account permissions before booking lessons. Verified Stripe webhook signatures and guarded against duplicate events so a payment could grant lesson credits only once.",
        ],
        ("Source code", GITHUB + "/PitchLabz"),
    ),
    (
        "MoveWise",
        "TypeScript, Next.js, Prisma, PostgreSQL",
        [
            "Designed a seven-factor ranking model for a rental search prototype. Each result explains how commute, amenities and other priorities affect its score and flags rent above the user’s budget.",
        ],
        ("Source code", GITHUB + "/movewise"),
    ),
]

COMMUNITY = [
    (
        "Chapter President",
        "ColorStack at Texas A&M University-Corpus Christi",
        [
            "Recruited members, organized campus events and invited guest speakers to meet with students.",
        ],
        None,
    ),
    (
        "Data Structures Tutor",
        "Python and algorithms",
        [
            "Mentored 20 students using individual practice plans for data structures and algorithm problems.",
        ],
        None,
    ),
]

SKILLS = [
    ("Languages", "Python, TypeScript, JavaScript, SQL, Java, C++"),
    ("Web and data", "React, Next.js, Vue, FastAPI, PostgreSQL, Supabase, Docker"),
    ("AI and testing", "pandas, OpenAI, Pinecone, Braintrust, Vitest"),
]

WIDTH, HEIGHT = letter
LEFT, RIGHT = 40, WIDTH - 40
INK = HexColor("#14202B")
BODY = HexColor("#253644")
MUTED = HexColor("#455968")
ORANGE = HexColor("#F57313")
RUST = HexColor("#A64204")
RULE = HexColor("#B7C2CC")


def font(family, filename, weight=None):
    """Embed portable TrueType subsets from the site's packaged webfonts."""
    face = TTFont(ROOT / "node_modules" / filename)
    if weight:
        face = instantiateVariableFont(face, {"wght": weight}, updateFontNames=True)
    face.flavor = None
    data = BytesIO()
    face.save(data)
    data.seek(0)
    pdfmetrics.registerFont(PDFTrueType(family, data))


def build():
    inter = "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"
    font("Body", inter, 400)
    font("Bold", inter, 700)
    font("Display", "@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    pdf = Canvas(str(OUT), pagesize=letter)
    pdf.setCreator("Jeremiah Sosa")
    pdf.setTitle("Jeremiah Sosa | Software Engineer")
    pdf.setAuthor("Jeremiah Sosa")
    pdf.setSubject("Software engineering, machine learning and coastal research")

    def text(x, y, label, size=10, face="Body", color=BODY):
        pdf.setFillColor(color)
        pdf.setFont(face, size)
        pdf.drawString(x, y, label)
        return x + pdf.stringWidth(label, face, size)

    def link(y, label, url):
        x = RIGHT - pdf.stringWidth(label, "Body", 9.25)
        text(x, y, label, 9.25, "Body", RUST)
        pdf.setStrokeColor(RUST)
        pdf.setLineWidth(0.42)
        pdf.line(x, y - 2, RIGHT, y - 2)
        pdf.linkURL(url, (x, y - 3, RIGHT, y + 9), relative=0, thickness=0)
        return x

    def section(y, title):
        x = text(LEFT, y, title.upper(), 14, "Display", RUST)
        pdf.setStrokeColor(RULE)
        pdf.setLineWidth(0.65)
        pdf.line(x + 9, y + 4, RIGHT, y + 4)
        return y - 20

    def entries(y, records):
        for title, context, bullets, target in records:
            x = text(LEFT, y, title, 10.75, "Bold", INK)
            separator = text(x + 6, y, "/", 10.5, "Bold", ORANGE)
            end = text(separator + 6, y, context, 10, "Body", MUTED)
            limit = link(y, *target) - 6 if target else RIGHT
            if end > limit:
                raise ValueError(f"Header too long for {title}")
            y -= 16
            for bullet in bullets:
                pdf.setFillColor(ORANGE)
                pdf.rect(LEFT + 1, y + 2, 3.2, 3.2, stroke=0, fill=1)
                for line in simpleSplit(bullet, "Body", 10, RIGHT - LEFT - 12):
                    text(LEFT + 12, y, line)
                    y -= 14.5
                y -= 2
            y -= 8
        return y

    pdf.setFillColor(ORANGE)
    pdf.rect(LEFT, HEIGHT - 80, 4, 43, stroke=0, fill=1)
    text(LEFT + 14, HEIGHT - 61, "JEREMIAH SOSA", 35, "Display", INK)
    text(LEFT + 15, HEIGHT - 79, "Software Engineer", 12.5, "Bold", MUTED)
    link(HEIGHT - 57, "github.com/jeremiahsosa77", GITHUB)
    link(HEIGHT - 74, "linkedin.com/in/jeremiah-sosa", LINKEDIN)

    y = section(HEIGHT - 109, "Education")
    x = text(LEFT, y, "University of Texas at San Antonio", 10.75, "Bold", INK)
    text(x + 11, y, "Computer Engineering, undergraduate program in progress", 10, "Body", MUTED)
    y = entries(section(y - 29, "Experience"), EXPERIENCE)
    y = entries(section(y - 4, "Selected projects"), PROJECTS)
    y = entries(section(y - 4, "Leadership and mentoring"), COMMUNITY)
    y = section(y - 4, "Technical skills")
    for topic, skills in SKILLS:
        text(LEFT, y, topic, 10, "Bold", INK)
        text(LEFT + 92, y, skills)
        y -= 15
    if y + 15 < 32:
        raise ValueError("Resume exceeds the one-page print area.")
    pdf.save()


if __name__ == "__main__":
    build()
