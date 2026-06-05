import pypdf
from pathlib import Path

path = Path(r"g:\portfolio\Jayant-Kumar-portfolio\resume\Jayant_Kumar__Resume.pdf")
reader = pypdf.PdfReader(path)
for i, page in enumerate(reader.pages, start=1):
    print(f"--- PAGE {i} ---")
    print(page.extract_text() or "")
